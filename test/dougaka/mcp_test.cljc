(ns dougaka.mcp-test
  "MCP の tool 面（dougaka.mcp）。stdin/stdout のループは bin が持つ。"
  (:require [cljs.test :refer [deftest is testing]]
            [dougaka.ingest :as ingest]
            [dougaka.mcp :as mcp]))

(deftest tools-list
  (let [res (mcp/handle-request {"jsonrpc" "2.0" "id" 1 "method" "tools/list" "params" {}})]
    (is (= ["dougaka_validate" "dougaka_plan"
            "dougaka_project_validate" "dougaka_brandkit_validate"
            "dougaka_canvas_validate" "dougaka_marketing_validate"
            "dougaka_marketing_plan"]
           (mapv #(get % "name") (get-in res ["result" "tools"]))))))

(deftest local-validators-accept-shapes
  (doseq [[tool text] {"dougaka_project_validate" "{\"name\":\"秋の短編\"}"
                       "dougaka_brandkit_validate" "{\"name\":\"GFTD\",\"colors\":[\"#112233\"]}"
                       "dougaka_canvas_validate" "{\"nodes\":[{\"id\":\"a\",\"kind\":\"image\"}],\"edges\":[]}"
                       "dougaka_marketing_validate" "{\"title\":\"予告\",\"targets\":[\"web\"]}"}]
    (let [res (mcp/call-tool tool {"text" text})
          body (js->clj (js/JSON.parse (get-in res ["content" 0 "text"])) :keywordize-keys false)]
      (is (= false (get res "isError")))
      (is (= true (get body "ok"))))))

(deftest local-validators-reject-with-named-errors
  (doseq [[tool text] {"dougaka_project_validate" "{}"
                       "dougaka_brandkit_validate" "{\"name\":\"x\",\"colors\":[\"red\"]}"
                       "dougaka_canvas_validate" "{\"nodes\":[{\"id\":\"a\",\"kind\":\"image\"}],\"edges\":[{\"from\":\"a\",\"to\":\"ghost\"}]}"
                       "dougaka_marketing_validate" (str "{\"copy\":\"" (apply str (repeat 4001 "a")) "\"}")}]
    (let [res (mcp/call-tool tool {"text" text})
          body (js->clj (js/JSON.parse (get-in res ["content" 0 "text"])) :keywordize-keys false)]
      (is (= false (get res "isError")))
      (is (= false (get body "ok")))
      (is (= 1 (count (get body "errors")))))))

(deftest validate-tool-ok
  (let [res (mcp/call-tool "dougaka_validate" {"text" ingest/sample-timeline})
        body (js->clj (js/JSON.parse (get-in res ["content" 0 "text"])) :keywordize-keys false)]
    (is (= false (get res "isError")))
    (is (= true (get body "ok")))))

(deftest validate-tool-rejects-empty
  (let [res (mcp/call-tool "dougaka_validate" {"text" ""})]
    (is (= true (get res "isError")))))

(deftest plan-tool-builds-segments
  (let [res (mcp/call-tool "dougaka_plan" {"text" ingest/sample-timeline "aspect" "portrait"})
        body (js->clj (js/JSON.parse (get-in res ["content" 0 "text"])) :keywordize-keys false)
        land-res (mcp/call-tool "dougaka_plan" {"text" ingest/sample-timeline "aspect" "landscape"})
        land-body (js->clj (js/JSON.parse (get-in land-res ["content" 0 "text"])) :keywordize-keys false)]
    (is (= false (get res "isError")))
    (is (= true (get body "ok")))
    (is (= 2 (get-in body ["plan" "segment-count"])))
    (is (= "portrait" (get-in body ["plan" "aspect"])))
    (is (= 720 (get-in body ["plan" "width"])))
    (is (= 1280 (get-in body ["plan" "height"])))
    (is (= "landscape" (get-in land-body ["plan" "aspect"])))
    (is (= 1280 (get-in land-body ["plan" "width"])))
    (is (= 720 (get-in land-body ["plan" "height"])))
    (testing "ffmpeg 台本が付く"
      (is (string? (get body "ffmpeg"))))))

(deftest plan-tool-reports-missing-frame
  (let [bad "{\"scenes\":[{\"index\":0}],\"assets\":[]}"
        res (mcp/call-tool "dougaka_plan" {"text" bad})
        body (js->clj (js/JSON.parse (get-in res ["content" 0 "text"])) :keywordize-keys false)]
    (is (= false (get res "isError")))
    (is (= false (get body "ok")))
    (is (= 1 (count (get body "errors"))))))

(deftest marketing-plan-attaches-render-plan
  (let [res (mcp/call-tool "dougaka_marketing_plan"
                           {"text" "{\"title\":\"予告\",\"targets\":[\"web\",\"signage\"]}"
                            "timeline" ingest/sample-timeline})
        body (js->clj (js/JSON.parse (get-in res ["content" 0 "text"])) :keywordize-keys false)]
    (is (= false (get res "isError")))
    (is (= true (get body "ok")))
    (is (= 2 (count (get (get body "share") "targets"))))
    (let [share (get body "share")]
      (is (= ["web" "signage"] (mapv #(get % "target") (get share "targets"))))
      (is (= 2 (get-in (first (get share "targets")) ["video" "segment-count"]))))))

(deftest marketing-plan-without-timeline-has-no-video
  (let [res (mcp/call-tool "dougaka_marketing_plan" {"text" "{\"title\":\"予告\",\"targets\":[\"web\"]}"})
        body (js->clj (js/JSON.parse (get-in res ["content" 0 "text"])) :keywordize-keys false)]
    (is (= false (get res "isError")))
    (is (= true (get body "ok")))
    (is (nil? (get-in (first (get (get body "share") "targets")) ["video"])))))

(deftest marketing-plan-rejects-bad-inputs
  (let [bad-marketing (mcp/call-tool "dougaka_marketing_plan"
                                     {"text" (str "{\"copy\":\"" (apply str (repeat 4001 "a")) "\"}")})
        bad-body (js->clj (js/JSON.parse (get-in bad-marketing ["content" 0 "text"])) :keywordize-keys false)
        bad-timeline (mcp/call-tool "dougaka_marketing_plan"
                                    {"text" "{\"title\":\"予告\"}" "timeline" "{\"scenes\":[]}"})
        timeline-body (js->clj (js/JSON.parse (get-in bad-timeline ["content" 0 "text"])) :keywordize-keys false)]
    (is (= false (get bad-marketing "isError")))
    (is (= false (get bad-body "ok")))
    (is (= 1 (count (get bad-body "errors"))))
    (is (= false (get bad-timeline "isError")))
    (is (= false (get timeline-body "ok")))))

(deftest unknown-tool-is-error-result
  (let [res (mcp/call-tool "nope" {})]
    (is (= true (get res "isError")))))

(deftest initialize-handshake
  (let [res (mcp/handle-request {"jsonrpc" "2.0" "id" 1 "method" "initialize" "params" {}})]
    (is (= "dougaka" (get-in res ["result" "serverInfo" "name"])))))
