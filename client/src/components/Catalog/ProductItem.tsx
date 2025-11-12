import React from 'react';

interface ProductItemProps {
    id: number;
    name: string;
    price: number;
    description: string;
    imageUrl: string;
}

const ProductItem: React.FC<ProductItemProps> = ({ id, name, price, description, imageUrl }) => {
    return (
        <div className="product-item" key={id}>
            <img src={imageUrl} alt={name} />
            <h3>{name}</h3>
            <p>{description}</p>
            <p>${price.toFixed(2)}</p>
            <button>Add to Cart</button>
        </div>
    );
};

export default ProductItem;