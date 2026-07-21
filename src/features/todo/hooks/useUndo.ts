import { useState, useCallback } from "react";


// ini interface untuk return value dari hooks useTodo
export interface UseUndoReturn<T> {
  state: T;
  commit: (newPresent: T) => void;
  undo: () => void;
  redo: () => void;
  canUndo: boolean;
  canRedo: boolean;
}

// struktur data internal untuk simpan riwayat state ada
interface HistoryState<T> {
  // riwayat pake past
  past: T[];
  // tampilkan state yg skrng (present)
  present: T;
  // state untuk hasil undo yg bisa di redo
  future: T[];
}

export function useUndo<T>(initialPresent: T): UseUndoReturn<T> {

  // iinisiasi state riwayat dengan nilai awal (present)
  const [history, setHistory] = useState<HistoryState<T>>({
    past: [],
    present: initialPresent,
    future: [],
  });

  // indikator untuk apkh bisadilkukan undo dan redo
  const canUndo = history.past.length > 0;
  const canRedo = history.future.length > 0;

  
  // fungsi undo untuk kembali ke state sebelumnya
  const undo = useCallback(() => {
    setHistory(currentState => {
    // kondisi kalau gada riawayt past galakukan apapap
    if (currentState.past.length === 0) return currentState; 
    
    const previous = currentState.past[currentState.past.length - 1];
    const newPast = currentState.past.slice(0, currentState.past.length - 1);

   return {
      past: newPast,
      present: previous,
      future: [currentState.present, ...currentState.future],
   };
  });  
}, []);


// fungsi redo mengulang kembali aksi yang di undo
 const redo = useCallback(() => {
    setHistory((currentState) => {
      // kondisi jika ga ada riwayat difuture, tidak lakukan apa"
      if (currentState.future.length === 0) return currentState;

      const next = currentState.future[0];
      const newFuture = currentState.future.slice(1);

      return {
        past: [...currentState.past, currentState.present],
        present: next,
        future: newFuture,
      };
    });
  }, []);

  // fungsi untuk menyimpan perbuhan state baru kedalam riwayat
  const commit = useCallback((newPresent: T) => {
    setHistory((currentState) => {
    
    // kondisi jika data baru sama persis dngn state saat ini, diabaikan updateny
    if (currentState.present == newPresent) return currentState;

    return {
      past: [...currentState.past, currentState.present],
      present: newPresent,
      future: [], // ini untuk reset future klo ada data baru
    };
    });
  }, []);

return {
  state: history.present,
  commit,
  undo,
  redo,
  canUndo,
  canRedo
};
}