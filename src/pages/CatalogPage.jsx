import { useEffect, useState } from 'react';
import ProdutoCard from '../components/ProdutoCard';

const mockProducts = [
  {
    id: 1,
    name: 'Fone de Ouvido Bluetooth',
    price: '199.90',
    image: 'https://images.unsplash.com/photo-1585386959984-a4155220f4aa?auto=format&fit=crop&w=800&q=80',
    description: 'Áudio estéreo, bateria de longa duração e design confortável.'
  },
  {
    id: 2,
    name: 'Mochila para Notebook',
    price: '249.90',
    image: 'https://images.unsplash.com/photo-1512436991641-6745cdb1723f?auto=format&fit=crop&w=800&q=80',
    description: 'Proteção para laptop e bolso extra para acessórios.'
  },
  {
    id: 3,
    name: 'Caneca de Cerâmica',
    price: '49.90',
    image: 'https://images.unsplash.com/photo-1517686469429-8df3e18e0bd5?auto=format&fit=crop&w=800&q=80',
    description: 'Caneca elegante para café e chá, com acabamento fosco.'
  }
];

function CatalogPage() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [formData, setFormData] = useState({
    name: '',
    price: '',
    description: '',
    image: ''
  });
  const [errors, setErrors] = useState({});

  useEffect(() => {
    const timer = setTimeout(() => {
      setProducts(mockProducts);
      setLoading(false);
    }, 1400);

    return () => clearTimeout(timer);
  }, []);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((current) => ({ ...current, [name]: value }));

    if (errors[name]) {
      setErrors((current) => ({ ...current, [name]: '' }));
    }
  };

  const validateForm = () => {
    const nextErrors = {};

    if (!formData.name.trim()) {
      nextErrors.name = 'Campo obrigatório';
    }
    if (!formData.price.trim()) {
      nextErrors.price = 'Campo obrigatório';
    }
    if (!formData.description.trim()) {
      nextErrors.description = 'Campo obrigatório';
    }

    return nextErrors;
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const nextErrors = validateForm();

    if (Object.keys(nextErrors).length) {
      setErrors(nextErrors);
      return;
    }

    const newProduct = {
      id: Date.now(),
      name: formData.name.trim(),
      price: Number(formData.price).toFixed(2),
      description: formData.description.trim(),
      image:
        formData.image.trim() ||
        'https://images.unsplash.com/photo-1512436991641-6745cdb1723f?auto=format&fit=crop&w=800&q=80'
    };

    setProducts((current) => [newProduct, ...current]);
    setFormData({ name: '', price: '', description: '', image: '' });
  };

  return (
    <main className="catalog-page">
      <section className="hero-panel">
        <div>
          <span>Portal de Produtos</span>
          <h1>Descubra produtos incríveis para o seu dia a dia</h1>
          <p>
            Use o formulário abaixo para cadastrar um novo produto e veja a lista ser atualizada em tempo real.
          </p>
        </div>
        <div className="hero-badge">React + Vite + useEffect</div>
      </section>

      <section className="catalog-section">
        <div className="catalog-controls">
          <h2>Catálogo de produtos</h2>
          <p>{loading ? 'Buscando produtos...' : `${products.length} produto(s) disponíveis`}</p>
        </div>

        {loading ? (
          <div className="loading-message">Carregando produtos...</div>
        ) : (
          <div className="product-grid">
            {products.map((product) => (
              <ProdutoCard key={product.id} {...product} />
            ))}
          </div>
        )}
      </section>

      <section className="form-section">
        <div className="form-panel">
          <h2>Adicionar novo produto</h2>
          <form onSubmit={handleSubmit} className="product-form">
            <label>
              Nome do produto
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="Nome do produto"
              />
              {errors.name && <span className="field-error">{errors.name}</span>}
            </label>

            <label>
              Preço
              <input
                type="number"
                name="price"
                value={formData.price}
                onChange={handleChange}
                step="0.01"
                min="0"
                placeholder="Ex: 99.90"
              />
              {errors.price && <span className="field-error">{errors.price}</span>}
            </label>

            <label>
              Descrição
              <textarea
                name="description"
                value={formData.description}
                onChange={handleChange}
                placeholder="Descrição do produto"
                rows="4"
              />
              {errors.description && <span className="field-error">{errors.description}</span>}
            </label>

            <label>
              URL da imagem (opcional)
              <input
                type="url"
                name="image"
                value={formData.image}
                onChange={handleChange}
                placeholder="https://..."
              />
            </label>

            <button type="submit" className="submit-button">
              Adicionar produto
            </button>
          </form>
        </div>
      </section>
    </main>
  );
}

export default CatalogPage;
