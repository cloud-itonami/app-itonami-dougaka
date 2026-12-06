(ns dougaka.page
  "Dougaka の静的ページ。ブラウザと同じ timeline 初期表示を描く。"
  (:require [html.core :as html]
            [dougaka.view :as view]))

(def ^:private site-title "dougaka Studio — Itonami メディア制作")

(def ^:private site-description
  "画像・動画・音声を Itonami のモデル基盤で制作します。Murakumo への操作は毎回確認します。timeline の ffmpeg 計画はブラウザ内で作ります。")

(def ^:private content-security-policy
  (str "default-src 'none'; script-src 'self' 'unsafe-inline' 'unsafe-eval'; "
       "style-src 'self' 'unsafe-inline'; img-src 'self' blob: data:; "
       "media-src blob:; connect-src 'self' https://generation.murakumo.cloud; "
       "object-src 'none'; frame-src 'none'; base-uri 'none'; form-action 'none'"))

(defn document
  "完全な HTML 文書。site/site.edn の順番で固定した静的資材を読む。"
  [{:keys [vendor-scripts scittle-scripts]}]
  (html/html5
   [:html {:lang "ja"}
    (into [:head
           [:meta {:charset "utf-8"}]
           [:meta {:http-equiv "Content-Security-Policy" :content content-security-policy}]
           [:meta {:name "viewport" :content "width=device-width, initial-scale=1, viewport-fit=cover"}]
           [:meta {:name "color-scheme" :content "dark"}]
           [:meta {:name "theme-color" :content "#0c0d12"}]
           [:meta {:name "description" :content site-description}]
           [:title site-title]
           [:link {:rel "stylesheet" :href "./studio.css"}]
           [:link {:rel "stylesheet" :href "./kotoba-client-consent.css"}]
           [:script {:type "module" :src "./studio-host.js"}]
           [:script {:type "module" :src "./semantic-studio.js"}]]
          (concat (map (fn [src] [:script {:src (str "./" src)}]) vendor-scripts)
                  (map (fn [src] [:script {:type "application/x-scittle" :src (str "./" src)}])
                       scittle-scripts)))
    [:body
     [:main
      [:div {:id "dougaka-studio"} [:p "Dougaka Studio を読み込んでいます。"]]
      [:details {:class "dougaka-plan-details"}
       [:summary "timeline から ffmpeg 組み立て計画を作る"]
       [:div {:id "app"} (view/main view/initial-model)]]]
     [:noscript [:p "計画を作るには JavaScript を有効にしてください。"]]]]))
