import os
import faiss
import numpy as np
import pickle
from typing import List, Tuple

INDEX_PATH = os.getenv("FAISS_INDEX_PATH", "./storage/faiss_index.bin")
META_PATH = os.getenv("FAISS_META_PATH", "./storage/faiss_meta.pkl")

class FaissIndex:
    def __init__(self):
        self.index = None
        self.id_to_meta = {}  
    
        if os.path.exists(INDEX_PATH) and os.path.exists(META_PATH):
            try:
                self.index = faiss.read_index(INDEX_PATH)
                with open(META_PATH, "rb") as f:
                    self.id_to_meta = pickle.load(f)
            except Exception:
                self.index = None
                self.id_to_meta = {}

    def _init_index(self, dim: int):
        self.index = faiss.IndexFlatIP(dim)
        self.next_id = len(self.id_to_meta)

    def add(self, vectors: List[List[float]], metas: List[dict]):
        """
        vectors: list of float lists
        metas: list of dict with metadata (must be same len)
        """
        arr = np.array(vectors).astype("float32")
        faiss.normalize_L2(arr)
        if self.index is None:
            dim = arr.shape[1]
            self._init_index(dim)
        start_id = self.index.ntotal
        self.index.add(arr)
        for i, m in enumerate(metas):
            self.id_to_meta[start_id + i] = m
        self._persist()

    def search(self, vector: List[float], top_k: int = 5) -> List[Tuple[dict, float]]:
        if self.index is None or self.index.ntotal == 0:
            return []
        q = np.array([vector]).astype("float32")
        faiss.normalize_L2(q)
        D, I = self.index.search(q, top_k)
        results = []
        for score, idx in zip(D[0], I[0]):
            if idx == -1:
                continue
            meta = self.id_to_meta.get(int(idx), {})
            results.append((meta, float(score)))
        return results

    def _persist(self):
        os.makedirs(os.path.dirname(INDEX_PATH), exist_ok=True)
        if self.index is not None:
            faiss.write_index(self.index, INDEX_PATH)
            with open(META_PATH, "wb") as f:
                pickle.dump(self.id_to_meta, f)


faiss_index = FaissIndex()
