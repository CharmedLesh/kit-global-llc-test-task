import { describe, it, expect } from "vitest";
import postsReducer, {
  setSearchFilter,
  setMyPostsOnly,
  resetFilters,
} from "~/store/slices/postsSlice";

function getInitialState() {
  return postsReducer(undefined, { type: "@@INIT" });
}

describe("postsSlice", () => {
  it("has correct initial state", () => {
    const state = getInitialState();
    expect(state.filters).toEqual({ search: "", myPostsOnly: false });
  });

  it("sets search filter", () => {
    const state = postsReducer(getInitialState(), setSearchFilter("hello"));
    expect(state.filters.search).toBe("hello");
  });

  it("sets myPostsOnly filter", () => {
    const state = postsReducer(getInitialState(), setMyPostsOnly(true));
    expect(state.filters.myPostsOnly).toBe(true);
  });

  it("resets filters", () => {
    let state = postsReducer(getInitialState(), setSearchFilter("test"));
    state = postsReducer(state, setMyPostsOnly(true));
    state = postsReducer(state, resetFilters());
    expect(state.filters).toEqual({ search: "", myPostsOnly: false });
  });
});
