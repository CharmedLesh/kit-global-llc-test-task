import { describe, it, expect } from "vitest";
import uiReducer, { showToast, clearToast } from "~/store/slices/uiSlice";

function getInitialState() {
  return uiReducer(undefined, { type: "@@INIT" });
}

describe("uiSlice", () => {
  it("has null toast initially", () => {
    const state = getInitialState();
    expect(state.toast).toBeNull();
  });

  it("shows a toast", () => {
    const state = uiReducer(
      getInitialState(),
      showToast({ message: "Done!", type: "success" })
    );
    expect(state.toast).toEqual({ message: "Done!", type: "success" });
  });

  it("clears toast", () => {
    let state = uiReducer(
      getInitialState(),
      showToast({ message: "Done!", type: "success" })
    );
    state = uiReducer(state, clearToast());
    expect(state.toast).toBeNull();
  });
});
