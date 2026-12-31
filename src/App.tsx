import React, { useState, useEffect } from 'react';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { HomePage } from './pages/HomePage';
import { BlogPage } from './pages/BlogPage';
import { BlogPostPage } from './pages/BlogPostPage';
import { CatalogoPage } from './pages/CatalogoPage';
import { ProdutoDetailPage } from './pages/ProdutoDetailPage';
import { ParceirosPage } from './pages/ParceirosPage';
import { ContatoPage } from './pages/ContatoPage';
import { DecolaPage } from './pages/DecolaPage';
import { ObrigadoPage } from './pages/ObrigadoPage';
import { blogPostsData } from './data/posts';

export function App() {
  const [currentPath, setCurrentPath] = useState<string>(() => {
    return window.location.pathname + window.location.search + window.location.hash;
  });

  useEffect(() => {
    const handlePopState = () => {
      setCurrentPath(window.location.pathname + window.location.search + window.location.hash);
    };

    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const handleNavigate = (path: string) => {
    const [pathWithoutHash, hash] = path.split('#');
    const targetUrl = pathWithoutHash || '/';
    const fullUrl = hash ? `${targetUrl}#${hash}` : targetUrl;

    window.history.pushState({}, '', fullUrl);
    setCurrentPath(fullUrl);

    if (hash) {
      window.setTimeout(() => {
        const el = document.getElementById(hash);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }, 60);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  // Parse path, search params and hash
  const [pathAndSearch] = currentPath.split('#');
  const [pathname, search] = pathAndSearch.split('?');
  const searchParams = new URLSearchParams(search || '');
  const idParam = searchParams.get('id');
  const assuntoParam = searchParams.get('assunto');

  const renderCurrentPage = () => {
    // Normalization
    const cleanPath = pathname.replace(/\/$/, '') || '/';

    if (cleanPath === '/' || cleanPath === '/index.html') {
      return <HomePage onNavigate={handleNavigate} />;
    }

    if (cleanPath === '/blog' || cleanPath === '/blog.html') {
      if (idParam) {
        return <BlogPostPage postId={idParam} onNavigate={handleNavigate} />;
      }
      return <BlogPage onNavigate={handleNavigate} />;
    }

    if (cleanPath === '/blog/post' || cleanPath === '/blog/post.html') {
      return <BlogPostPage postId={idParam || blogPostsData[0].id} onNavigate={handleNavigate} />;
    }

    if (cleanPath.startsWith('/blog/')) {
      const slugOrId = cleanPath.replace('/blog/', '').replace(/\.html$/, '');
      const matchedPost = blogPostsData.find((p) => p.slug === slugOrId || p.id === slugOrId);
      if (matchedPost) {
        return <BlogPostPage postId={matchedPost.id} onNavigate={handleNavigate} />;
      }
      return <BlogPage onNavigate={handleNavigate} />;
    }

    if (cleanPath === '/catalogo' || cleanPath === '/catalogo.html') {
      return <CatalogoPage onNavigate={handleNavigate} />;
    }

    if (cleanPath === '/loja/produto' || cleanPath === '/loja/produto.html' || cleanPath === '/loja/camiseta.html') {
      return <ProdutoDetailPage productId={idParam || 'camiseta-cafe-uxui'} onNavigate={handleNavigate} />;
    }

    if (cleanPath === '/parceiros' || cleanPath === '/parceiros.html') {
      return <ParceirosPage onNavigate={handleNavigate} />;
    }

    if (cleanPath === '/contato' || cleanPath === '/contato.html') {
      return <ContatoPage onNavigate={handleNavigate} initialSubject={assuntoParam} />;
    }

    if (cleanPath === '/decola' || cleanPath === '/decola.html') {
      return <DecolaPage onNavigate={handleNavigate} />;
    }

    if (cleanPath === '/obrigado' || cleanPath === '/obrigado.html') {
      return <ObrigadoPage onNavigate={handleNavigate} />;
    }

    // Default fallback to HomePage
    return <HomePage onNavigate={handleNavigate} />;
  };

  return (
    <div className="app-root">
      <Header currentPath={pathname} onNavigate={handleNavigate} />
      <div className="page-content">{renderCurrentPage()}</div>
      <Footer onNavigate={handleNavigate} />
    </div>
  );
}
export default App;
