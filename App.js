import React, { useState } from 'react';

/* ============================================
   COMPONENTE CONTADOR
============================================ */
function Counter() {
  const [value, setValue] = useState(0);
  const [step, setStep] = useState(1);

  const increment = () => setValue((prev) => prev + step);
  const decrement = () => setValue((prev) => prev - step);
  const reset = () => setValue(0);

  const moodMessage =
    value > 10
      ? 'Caramba, você já clicou bastante! 😅'
      : value < 0
      ? 'Eita, valor negativo! 👀'
      : 'Continue testando o contador.';

  return (
    <div style={styles.card}>
      <h2>Contador</h2>
      <p style={styles.description}>Teste eventos e estados no React</p>

      <div style={styles.counterDisplay}>
        <span>Valor atual: </span>
        <strong style={styles.counterValue}>{value}</strong>
      </div>

      <div style={styles.stepContainer}>
        <label>Passo:</label>
        <input
          type="number"
          min="1"
          value={step}
          onChange={(e) => setStep(Number(e.target.value))}
          style={styles.input}
        />
      </div>

      <div style={styles.actions}>
        <button style={styles.button} onClick={decrement}>- Diminuir</button>
        <button style={styles.button} onClick={reset}>Resetar</button>
        <button style={styles.button} onClick={increment}>+ Aumentar</button>
      </div>

      <p style={styles.message}>{moodMessage}</p>
    </div>
  );
}

/* ============================================
   COMPONENTE GITHUB REPOS
============================================ */
function GitHubRepos() {
  const [username, setUsername] = useState('');
  const [repos, setRepos] = useState([]);
  const [status, setStatus] = useState('idle');
  const [error, setError] = useState('');

  const handleSearch = async (e) => {
    e.preventDefault();

    if (!username.trim()) {
      setError('Digite um usuário do GitHub.');
      setStatus('error');
      return;
    }

    try {
      setStatus('loading');
      setError('');

      const response = await fetch(
        `https://api.github.com/users/${username}/repos?sort=updated&per_page=10`
      );

      if (!response.ok) {
        throw new Error('Usuário não encontrado.');
      }

      const data = await response.json();
      setRepos(data);
      setStatus('success');
    } catch (err) {
      setError(err.message);
      setStatus('error');
    }
  };

  return (
    <div style={styles.card}>
      <h2>Repositórios do GitHub</h2>
      <p style={styles.description}>Digite o nome de um usuário</p>

      <form onSubmit={handleSearch} style={styles.form}>
        <input
          type="text"
          placeholder="Ex: victoralvessiqueira"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          style={styles.inputFull}
        />
        <button type="submit" style={styles.searchButton}>
          Buscar
        </button>
      </form>

      {status === 'loading' && <p>Carregando...</p>}
      {status === 'error' && <p style={styles.error}>{error}</p>}

      {status === 'success' && (
        <ul style={styles.list}>
          {repos.map((repo) => (
            <li key={repo.id} style={styles.repoItem}>
              <a href={repo.html_url} target="_blank" rel="noreferrer">
                {repo.name}
              </a>
              <p>{repo.description}</p>
              <small>
                ⭐ {repo.stargazers_count} • {repo.language}
              </small>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

/* ============================================
   APP PRINCIPAL
============================================ */
export default function App() {
  const [page, setPage] = useState('counter');

  return (
    <div style={styles.app}>
      <h1 style={styles.title}>Meu Projeto React 🚀</h1>

      <div style={styles.nav}>
        <button
          style={page === 'counter' ? styles.activeNav : styles.navButton}
          onClick={() => setPage('counter')}
        >
          Contador
        </button>

        <button
          style={page === 'github' ? styles.activeNav : styles.navButton}
          onClick={() => setPage('github')}
        >
          GitHub
        </button>
      </div>

      {page === 'counter' && <Counter />}
      {page === 'github' && <GitHubRepos />}

      <footer style={styles.footer}>
        <small>Desenvolvido em React • {new Date().getFullYear()}</small>
      </footer>
    </div>
  );
}

/* ============================================
   ESTILOS (TUDO JUNTO)
============================================ */
const styles = {
  app: {
    minHeight: '100vh',
    backgroundColor: '#0f172a',
    color: '#e5e7eb',
    padding: '20px',
    fontFamily: 'Arial, sans-serif',
    textAlign: 'center'
  },

  title: {
    marginBottom: '20px'
  },

  nav: {
    marginBottom: '20px'
  },

  navButton: {
    margin: '0 5px',
    padding: '8px 16px',
    borderRadius: '20px',
    border: 'none',
    cursor: 'pointer',
    background: '#1f2937',
    color: '#e5e7eb'
  },

  activeNav: {
    margin: '0 5px',
    padding: '8px 16px',
    borderRadius: '20px',
    border: 'none',
    cursor: 'pointer',
    background: '#2563eb',
    color: '#ffffff'
  },

  card: {
    background: '#020617',
    padding: '20px',
    borderRadius: '12px',
    marginTop: '20px',
    maxWidth: '600px',
    margin: '20px auto',
    boxShadow: '0 10px 25px rgba(0,0,0,0.5)'
  },

  description: {
    color: '#9ca3af'
  },

  counterDisplay: {
    fontSize: '20px',
    margin: '10px 0'
  },

  counterValue: {
    fontSize: '28px',
    marginLeft: '6px'
  },

  stepContainer: {
    margin: '10px 0'
  },

  input: {
    marginLeft: '8px',
    padding: '4px'
  },

  inputFull: {
    padding: '8px',
    borderRadius: '10px',
    border: '1px solid #444',
    width: '100%',
    marginBottom: '10px'
  },

  actions: {
    display: 'flex',
    justifyContent: 'center',
    gap: '10px',
    marginTop: '10px'
  },

  button: {
    padding: '8px 14px',
    borderRadius: '20px',
    border: 'none',
    cursor: 'pointer',
    background: '#1f2937',
    color: '#e5e7eb'
  },

  searchButton: {
    marginTop: '8px',
    padding: '8px',
    borderRadius: '20px',
    border: 'none',
    cursor: 'pointer',
    background: '#22c55e',
    color: '#022c22'
  },

  message: {
    marginTop: '10px',
    color: '#9ca3af'
  },

  error: {
    color: '#f87171'
  },

  list: {
    listStyle: 'none',
    padding: 0,
    marginTop: '15px'
  },

  repoItem: {
    background: '#020617',
    border: '1px solid #1f2937',
    padding: '10px',
    borderRadius: '10px',
    marginBottom: '10px'
  },

  form: {
    display: 'flex',
    flexDirection: 'column',
    gap: '5px'
  },

  footer: {
    marginTop: '30px',
    fontSize: '12px',
    opacity: 0.7
  }
};
