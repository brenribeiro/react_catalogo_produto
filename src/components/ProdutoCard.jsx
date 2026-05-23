function ProdutoCard({ name, price, image, description }) {
  return (
    <article className="produto-card">
      <img src={image} alt={name} />
      <div className="card-body">
        <h3>{name}</h3>
        <p className="product-price">R$ {price}</p>
        <p>{description}</p>
      </div>
    </article>
  );
}

export default ProdutoCard;
