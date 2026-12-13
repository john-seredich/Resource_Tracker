import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";

import { uiActions } from "../store/ui-slice";
import supabase from "../supabaseClient";

const BOARD_ID = "main";
const LOCAL_KEY = "board-demo";

const useBoardSync = () => {
  const dispatch = useDispatch();
  const board = useSelector((state) => state.ui);
  const [loaded, setLoaded] = useState(false);

  // Load once on startup
  useEffect(() => {
    const load = async () => {
      console.log("useBoardSync v3: plain select");
      if (!supabase) {
        // Demo mode: restore from the browser if there is a saved board
        try {
          const saved = localStorage.getItem(LOCAL_KEY);
          if (saved) dispatch(uiActions.replaceState(JSON.parse(saved)));
        } catch (e) {
          console.error("Local load failed:", e);
        }
        setLoaded(true);
        return;
      }

      const { data, error } = await supabase
        .from("boards")
        .select("data")
        .eq("id", BOARD_ID);

      if (error) {
        console.error("Load failed:", error);
        return;
      }
      if (data && data.length > 0) {
        dispatch(uiActions.replaceState(data[0].data));
      }
      setLoaded(true);
    };
    load();
  }, [dispatch]);

  // Save (debounced) whenever the board changes
  useEffect(() => {
    if (!loaded) return;

    const timer = setTimeout(async () => {
      if (!supabase) {
        try {
          localStorage.setItem(LOCAL_KEY, JSON.stringify(board));
        } catch (e) {
          console.error("Local save failed:", e);
        }
        return;
      }

      const { error } = await supabase.from("boards").upsert({
        id: BOARD_ID,
        data: board,
        updated_at: new Date().toISOString(),
      });
      if (error) console.error("Save failed:", error);
    }, 500);

    return () => clearTimeout(timer);
  }, [board, loaded]);

  return loaded;
};
console.log("useBoardSync v2: maybeSingle");
export default useBoardSync;
