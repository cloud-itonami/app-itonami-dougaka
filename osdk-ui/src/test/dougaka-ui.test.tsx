import { describe, expect, it } from "vitest";
import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { DougakaOsdkRoot } from "../components/DougakaOsdkRoot";

describe("Dougaka @osdk/react Studio", () => {
  it("loads VideoProject & ClipRenderJob and creates a new project + clip job", async () => {
    render(<DougakaOsdkRoot />);

    await waitFor(() => {
      expect(screen.getAllByText(/Awai OS 2026 オープニング短編/).length).toBeGreaterThan(0);
    });

    fireEvent.change(screen.getByLabelText("新規プロジェクト名"), {
      target: { value: "Awai VM 実機テスト映像" },
    });
    fireEvent.click(screen.getByText("プロジェクトを作成"));

    await waitFor(() => {
      expect(screen.getAllByText("Awai VM 実機テスト映像").length).toBeGreaterThan(0);
    });

    fireEvent.change(screen.getByLabelText("クリップ生成プロンプト"), {
      target: { value: "青い海と朝焼けの 4 秒タイムラプス" },
    });
    fireEvent.click(screen.getByText("クリップを生成"));

    await waitFor(() => {
      expect(screen.getAllByText("青い海と朝焼けの 4 秒タイムラプス").length).toBeGreaterThan(0);
    });
  });

  it("publishes active project to Aozora via publishDougakaProject action", async () => {
    render(<DougakaOsdkRoot />);

    await waitFor(() => {
      expect(screen.getByText("Aozora へ公開依頼")).toBeTruthy();
    });

    fireEvent.click(screen.getByText("Aozora へ公開依頼"));
    await waitFor(() => {
      expect(screen.getByRole("status").textContent).toContain("Aozora");
    });
  });
});
