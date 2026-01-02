// src/App.jsx
import { useEffect, useReducer, useState } from "react";
import { fetchPosts } from "./api/postsApi";
import { initialState, postsReducer } from "./reducer/postsReducer";
import PostList from "./components/PostList";
import FilterForm from "./components/FilterForm";
import "./App.css";

function App() {
  // 1. Reducer ile State Yönetimi
  const [state, dispatch] = useReducer(postsReducer, initialState);
  
  // 2. Filtreleme için Local State
  const [searchTerm, setSearchTerm] = useState("");

  // 3. Veri Çekme (Side Effect)
  useEffect(() => {
    let isMounted = true; 

    const loadData = async () => {
      dispatch({ type: "FETCH_START" });
      try {
        const data = await fetchPosts();
        if (isMounted) {
          dispatch({ type: "FETCH_SUCCESS", payload: data });
        }
      } catch (error) {
        if (isMounted) {
          dispatch({ type: "FETCH_ERROR", payload: error.message });
        }
      }
    };

    loadData();

    return () => {
      isMounted = false;
    };
  }, []);

  // 4. Derived State (Türetilmiş Durum)
  const filteredPosts = state.posts.filter((post) =>
    post.title.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="container">
      <h1>Post Dashboard</h1>
      
      {/* Arama Formu */}
      <FilterForm searchTerm={searchTerm} onSearchChange={setSearchTerm} />

      {/* Durum Kontrolleri */}
      {state.loading && <p className="loading">Yükleniyor...</p>}
      
      {state.error && <p className="error">Hata: {state.error}</p>}
      
      {!state.loading && !state.error && filteredPosts.length === 0 && (
        <p>Sonuç bulunamadı.</p>
      )}
      
      {!state.loading && !state.error && filteredPosts.length > 0 && (
        <PostList posts={filteredPosts} />
      )}
    </div>
  );
}

export default App;