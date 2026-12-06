(ns dougaka.view
  "dougaka の画面 —— 状態 -> hiccup の純関数。

  同じ関数を 2 か所が描く:
  - **SSR**（site/dougaka/page.cljc）: 初期状態で 1 回描き、JS 無しでも
    「何の道具か・データは送信されない」が読める HTML にする。
  - **ブラウザ**（site/app.cljc）: Reagent が同じ hiccup を描き直す。

  イベントは引数の `h` から取る: `(h :click ev)` `(h :value ev)` が handler
  （または nil）を返す。SSR は常に nil を返す h を渡す。

  hiccup は React 安全に書く: :style を使わない、:class は文字列。
  見た目は Studio と同じスタイルシートで定義する。"
  (:require [kotoba.lang.text :as text]
            [dougaka.core :as core]
            [dougaka.export :as export]))

(def initial-model
  {:import {:text "" :aspect "portrait" :error nil}
   :plan nil
   :report nil
   :locale :ja})

(def ^:private messages
  {:ja {:title "dougaka — 動画組み立てプラン"
        :lead-1 "timeline の JSON から ffmpeg の組み立て計画（segments / 解像度 / 台本）を作る。"
        :lead-2 "ブラウザの中だけで動き、入力は送信されない（外部リクエストはゼロ）。mp4 のエンコードはしない。"
        :step-1 "1. timeline を貼る"
        :timeline-help "scenes / assets / lines を持つ JSON。本家 dougaka の render 入力と同形。"
        :aspect-label "アスペクト"
        :aspect-portrait "縦 9:16（720x1280）"
        :aspect-landscape "横 16:9（1280x720）"
        :build-plan "計画を作る"
        :load-sample "サンプルを入れる"
        :step-2 "2. 検証"
        :validation-ok "検証 OK。足りない scene frame はありません。"
        :step-3 "3. 計画"
        :silent "（無音）"
        :script-heading "ffmpeg 台本（表示用）"
        :save-plan "計画 JSON を保存"
        :save-script "台本 .sh を保存"
        :clear "消去する"
        :footer-1 "計画はこのブラウザの中だけで作る。localStorage にだけ残り、「消去する」で消える。"
        :footer-2 "本家 dougaka（動画生成・mp4 エンコード）とは違い、生成 AI・B2・Kotobase への接続はない。"}
   :en {:title "dougaka — Video assembly plan"
        :lead-1 "Build an ffmpeg assembly plan (segments / resolution / script) from timeline JSON. "
        :lead-2 "Runs entirely in this browser; nothing is sent externally (zero network requests). Does not encode mp4."
        :step-1 "1. Paste timeline"
        :timeline-help "JSON with scenes / assets / lines matching the dougaka render input schema."
        :aspect-label "Aspect ratio"
        :aspect-portrait "Portrait 9:16 (720x1280)"
        :aspect-landscape "Landscape 16:9 (1280x720)"
        :build-plan "Build plan"
        :load-sample "Load sample"
        :step-2 "2. Validation"
        :validation-ok "Validation OK. No missing scene frames."
        :step-3 "3. Plan"
        :silent "(silent)"
        :script-heading "ffmpeg script (preview)"
        :save-plan "Save plan JSON"
        :save-script "Save script .sh"
        :clear "Clear"
        :footer-1 "Plans are built locally in this browser, stored only in localStorage, and removed with Clear. "
        :footer-2 "Unlike full dougaka rendering, there is no generative AI, B2, or Kotobase connection here."}})

(defn- locale-copy [locale]
  (get messages (if (= locale :en) :en :ja)))

(defn- with-handler [m k f] (if f (assoc m k f) m))

(defn- btn
  ([h ev label] (btn h ev label {}))
  ([h ev label {:keys [type disabled aria-label]}]
   [:button (with-handler (cond-> {:type "button" :class "dougaka-button"
                                   :data-variant (or type "secondary")}
                            disabled (assoc :disabled true)
                            aria-label (assoc :aria-label aria-label))
              :on-click (h :click ev))
    label]))

(defn- text-area [h ev value opts]
  [:textarea (with-handler (merge {:rows 10 :value (or value "")} opts)
               :on-change (h :value ev))])

(defn- select-el [h ev value options opts]
  (into [:select (with-handler (merge {:value (str value)} opts)
                   :on-change (h :value ev))]
        (map (fn [[v label]] [:option {:value (str v)} label]) options)))

(defn- field [id label control & [support]]
  (let [support-id (str id "-help")]
    [:div {:class "studio-control dougaka-field"}
     [:label {:for id} label]
     (cond-> (assoc-in control [1 :id] id)
       support (assoc-in [1 :aria-describedby] support-id))
     (when support [:small {:id support-id} support])]))

(defn- notice [tone text]
  [:p {:class "dougaka-notice" :data-tone tone :role (if (= tone "error") "alert" "status")} text])

(defn- plan-table [plan copy]
  [:div {:class "dougaka-table"}
   [:table
    [:thead [:tr [:th {:scope "col"} "scene"] [:th {:scope "col"} "frame"] [:th {:scope "col"} "voice / text"]]]
    (into [:tbody]
          (map-indexed
           (fn [i s]
             [:tr [:td {:class "dougaka-num"} (str (get s "scene-index"))]
              [:td [:code (get s "frame-blob-key")]]
              [:td (let [vs (get s "voice-blob-keys") ts (get s "texts")]
                     (if (seq vs)
                       (text/join ", " (map (fn [v t] (str v (when (seq t) (str " \"" t "\"")))) vs ts))
                       (:silent copy)))]])
           (get plan "segments")))]])

(defn main
  "状態 -> hiccup。handlers は site/app.cljc の h 対応（SSR では空）。"
  ([model] (main model {}))
  ([model handlers]
   (let [h (or (:h handlers) (fn [_ _] nil))
         copy (locale-copy (:locale model))
         import (:import model)
         plan (:plan model)
         report (:report model)]
     [:div {:class "dougaka"}
      [:div {:class "dougaka-header"}
       [:h2 (:title copy)]
       [:p {:class "dougaka-lead"}
        (:lead-1 copy)
        (:lead-2 copy)]]
      [:section {:class "dougaka-panel"}
       [:h2 (:step-1 copy)]
       (field "dougaka-text" "timeline JSON"
              (text-area h [:import/text] (:text import) {:id "dougaka-text"})
              (:timeline-help copy))
       (field "dougaka-aspect" (:aspect-label copy)
              (select-el h [:import/aspect] (:aspect import)
                         [["portrait" (:aspect-portrait copy)] ["landscape" (:aspect-landscape copy)]] {}))
       [:div {:class "dougaka-row"}
        (btn h [:import/run] (:build-plan copy) {:type "primary"})
        (btn h [:import/sample] (:load-sample copy) {})]
       (when-let [e (:error import)] (notice "error" e))]
      (when report
        [:section {:class "dougaka-panel"}
         [:h2 (:step-2 copy)]
         (if (seq (:errors report))
           (into [:ul {:class "dougaka-errors"}]
                 (map (fn [e] [:li [:code e]]) (:errors report)))
           (notice "ok" (:validation-ok copy)))])
      (when plan
        [:section {:class "dougaka-panel"}
         [:h2 (:step-3 copy)]
         [:dl {:class "dougaka-facts"}
          [:dt "video-id"] [:dd [:code (get plan "video-id")]]
          [:dt "aspect"] [:dd (str (get plan "aspect") " " (get plan "width") "x" (get plan "height") " @" (get plan "fps") "fps")]
          [:dt "segments"] [:dd (str (get plan "segment-count"))]]
         (plan-table plan copy)
         [:h3 (:script-heading copy)]
         [:pre {:class "dougaka-pre"} (export/ffmpeg-script plan)]
         [:div {:class "dougaka-row"}
          (btn h [:export/plan] (:save-plan copy) {})
          (btn h [:export/script] (:save-script copy) {})
          (btn h [:clear/run] (:clear copy) {})]])
      [:footer {:class "dougaka-footer"}
       [:p (:footer-1 copy)
        (:footer-2 copy)]]])))
