package __PACKAGE__

import android.content.res.Configuration
import android.os.Build
import android.os.Bundle
import android.view.View
import androidx.core.view.ViewCompat
import androidx.core.view.WindowCompat
import androidx.core.view.WindowInsetsCompat
import kotlin.math.max
import network.awai.webview.FormServiceOff

/**
 * Dougaka Studio Android activity (AWAI-4309 / item:806 DG1).
 *
 * Dougaka Studio renders an always-dark surface (#0c0d12 page background,
 * #111117 dark controls, color-scheme: dark). Following the awai-system-bars
 * dark-surface policy (background luminance < 0.5 => light status/navigation
 * bar icons), enforce dark system bar backgrounds and light icons
 * (isAppearanceLightStatusBars = false, isAppearanceLightNavigationBars = false)
 * regardless of device DayNight uiMode so status-bar clock and signal icons
 * remain legible on the dark Studio background.
 */
class MainActivity : TauriActivity() {
    companion object {
        private val DARK_SURFACE_COLOR = 0xFF0C0D12.toInt()
    }

    override fun onCreate(savedInstanceState: Bundle?) {
        // Before the WebView exists: it must not ask Google's form service about this page (AWAI-4687).
        FormServiceOff.apply()
        super.onCreate(savedInstanceState)
        WindowCompat.setDecorFitsSystemWindows(window, false)
        val content = findViewById<View>(android.R.id.content)
        ViewCompat.setOnApplyWindowInsetsListener(content) { view, insets ->
            val bars = insets.getInsets(
                WindowInsetsCompat.Type.systemBars() or WindowInsetsCompat.Type.displayCutout()
            )
            val ime = insets.getInsets(WindowInsetsCompat.Type.ime())
            view.setPadding(bars.left, bars.top, bars.right, max(bars.bottom, ime.bottom))
            insets
        }
        applyDarkSystemBars()
        ViewCompat.requestApplyInsets(content)
    }

    // uiMode is declared in AndroidManifest.xml configChanges so a device theme
    // switch reaches onConfigurationChanged instead of recreating the activity.
    // Re-apply light icons on dark bars so a DayNight flip cannot restore dark icons.
    override fun onConfigurationChanged(newConfig: Configuration) {
        super.onConfigurationChanged(newConfig)
        applyDarkSystemBars()
    }

    override fun onWindowFocusChanged(hasFocus: Boolean) {
        super.onWindowFocusChanged(hasFocus)
        if (hasFocus) applyDarkSystemBars()
    }

    @Suppress("DEPRECATION")
    private fun applyDarkSystemBars() {
        window.decorView.setBackgroundColor(DARK_SURFACE_COLOR)
        window.statusBarColor = DARK_SURFACE_COLOR
        window.navigationBarColor = DARK_SURFACE_COLOR
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.Q) {
            window.isStatusBarContrastEnforced = false
            window.isNavigationBarContrastEnforced = false
        }
        val controller = WindowCompat.getInsetsController(window, window.decorView)
        controller.isAppearanceLightStatusBars = false
        controller.isAppearanceLightNavigationBars = false
    }
}
