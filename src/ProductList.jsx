import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { addItem } from './CartSlice';
import CartItem from './CartItem';
import './ProductList.css';

function ProductList({ onHomeClick }) {
  const [showCart, setShowCart] = useState(false);
  const [addedToCart, setAddedToCart] = useState({});
  const dispatch = useDispatch();
  const cartItems = useSelector((state) => state.cart.items);

  const totalItemsInCart = cartItems.reduce((total, item) => total + item.quantity, 0);

  const plantsArray = [
    {
      category: 'Plantas Purificadoras de Aire',
      plants: [
        {
          name: 'Lengua de Suegra',
          image: 'https://cdn.pixabay.com/photo/2021/01/22/06/04/snake-plant-5939187_1280.jpg',
          description: 'Produce oxígeno por la noche, mejorando la calidad del aire.',
          cost: '$15',
        },
        {
          name: 'Cinta (Malamadre)',
          image: 'https://cdn.pixabay.com/photo/2018/07/11/06/47/chlorophytum-3530413_1280.jpg',
          description: 'Filtra formaldehído y xileno del ambiente.',
          cost: '$12',
        },
        {
          name: 'Lirio de la Paz',
          image: 'https://cdn.pixabay.com/photo/2019/06/12/14/14/peace-lilies-4269365_1280.jpg',
          description: 'Elimina esporas de moho y purifica el aire interior.',
          cost: '$18',
        },
        {
          name: 'Helecho de Boston',
          image: 'https://cdn.pixabay.com/photo/2020/04/30/19/52/boston-fern-5114414_1280.jpg',
          description: 'Aporta humedad natural y elimina contaminantes.',
          cost: '$20',
        },
        {
          name: 'Ficus Elástica',
          image: 'https://cdn.pixabay.com/photo/2020/02/15/11/49/flower-4850729_1280.jpg',
          description: 'Fácil de cuidar y excelente para absorber toxinas.',
          cost: '$17',
        },
        {
          name: 'Aloe Vera',
          image: 'https://cdn.pixabay.com/photo/2018/04/02/07/42/leaf-3283175_1280.jpg',
          description: 'Purifica el aire y posee propiedades medicinales calmantes.',
          cost: '$14',
        },
      ],
    },
    {
      category: 'Plantas Aromáticas',
      plants: [
        {
          name: 'Lavanda',
          image: 'https://images.unsplash.com/photo-1611909023032-2d6b3134ecba?q=80&w=1074&auto=format&fit=crop',
          description: 'Aroma relajante ideal para reducir el estrés.',
          cost: '$20',
        },
        {
          name: 'Jazmín',
          image: 'https://images.unsplash.com/photo-1592729645009-b96d1e63d14b?q=80&w=1170&auto=format&fit=crop',
          description: 'Fragancia dulce que favorece un descanso reparador.',
          cost: '$18',
        },
        {
          name: 'Romero',
          image: 'https://cdn.pixabay.com/photo/2019/10/11/07/12/rosemary-4541241_1280.jpg',
          description: 'Aroma revitalizante, excelente tanto para decoración como cocina.',
          cost: '$15',
        },
        {
          name: 'Menta',
          image: 'https://cdn.pixabay.com/photo/2016/01/07/18/16/mint-1126282_1280.jpg',
          description: 'Aroma fresco y vigorizante, muy fácil de cultivar.',
          cost: '$12',
        },
        {
          name: 'Toronjil (Melisa)',
          image: 'https://cdn.pixabay.com/photo/2019/09/16/07/41/balm-4480134_1280.jpg',
          description: 'Fragancia cítrica que promueve la calma y el bienestar.',
          cost: '$14',
        },
        {
          name: 'Jacinto',
          image: 'https://cdn.pixabay.com/photo/2019/04/07/20/20/hyacinth-4110726_1280.jpg',
          description: 'Flores vistosas con una fragancia intensa y agradable.',
          cost: '$22',
        },
      ],
    },
    {
      category: 'Plantas de Bajo Mantenimiento',
      plants: [
        {
          name: 'Planta ZZ',
          image: 'https://images.unsplash.com/photo-1632207691143-643e2a9a9361?q=80&w=464&auto=format&fit=crop',
          description: 'Tolera poca luz y riegos espaciados sin perder su brillo.',
          cost: '$25',
        },
        {
          name: 'Pothos',
          image: 'https://cdn.pixabay.com/photo/2018/11/15/10/32/plants-3816945_1280.jpg',
          description: 'Planta colgante muy resistente que crece en casi cualquier condición.',
          cost: '$10',
        },
        {
          name: 'Suculenta Echeveria',
          image: 'https://cdn.pixabay.com/photo/2016/11/21/16/05/cacti-1846147_1280.jpg',
          description: 'Requiere muy poca agua y luce espectacular en espacios iluminados.',
          cost: '$18',
        },
        {
          name: 'Aglaonema',
          image: 'https://cdn.pixabay.com/photo/2014/10/10/04/27/aglaonema-482915_1280.jpg',
          description: 'Follaje colorido que prospera en interiores con luz indirecta.',
          cost: '$22',
        },
        {
          name: 'Cast Iron (Aspidistra)',
          image: 'https://cdn.pixabay.com/photo/2017/02/16/18/04/cast-iron-plant-2072008_1280.jpg',
          description: 'Prácticamente indestructible, resiste cambios de temperatura y sombra.',
          cost: '$20',
        },
        {
          name: 'Cactus Pequeño',
          image: 'https://cdn.pixabay.com/photo/2016/07/06/20/47/prickly-pear-1501307_1280.jpg',
          description: 'Ideal para escritorios soleados con mínimo cuidado.',
          cost: '$13',
        },
      ],
    },
  ];

  const handleAddToCart = (plant) => {
    dispatch(addItem(plant));
    setAddedToCart((prevState) => ({
      ...prevState,
      [plant.name]: true,
    }));
  };

  const handlePlantsClick = (e) => {
    e.preventDefault();
    setShowCart(false);
  };

  const handleCartClick = (e) => {
    e.preventDefault();
    setShowCart(true);
  };

  const handleContinueShopping = (e) => {
    e.preventDefault();
    setShowCart(false);
  };

  const isItemInCart = (plantName) => {
    return cartItems.some((item) => item.name === plantName);
  };

  return (
    <div>
      {/* Barra de navegación */}
      <nav className="navbar">
        <div className="tag">
          <div className="luxury">
            <img
              src="https://cdn.pixabay.com/photo/2020/08/05/13/12/eco-5465432_1280.png"
              alt="Logo Paradise Nursery"
              style={{ width: '50px', height: '50px', borderRadius: '50%', objectFit: 'cover' }}
            />
            <a href="#home" onClick={(e) => { e.preventDefault(); onHomeClick(); }}>
              <div>
                <h3>Paradise Nursery</h3>
                <i>Donde el verde se encuentra con la serenidad</i>
              </div>
            </a>
          </div>
        </div>

        <div className="ul">
          <div>
            <a href="#home" onClick={(e) => { e.preventDefault(); onHomeClick(); }}>
              Inicio
            </a>
          </div>
          <div>
            <a href="#plants" onClick={handlePlantsClick}>
              Plantas
            </a>
          </div>
          <div>
            <a href="#cart" onClick={handleCartClick} className="cart-link">
              <h1 className="cart">
                🛒 <span className="cart_quantity_count">{totalItemsInCart}</span>
              </h1>
            </a>
          </div>
        </div>
      </nav>

      {/* Vista condicional: Listado de Productos o Carrito */}
      {!showCart ? (
        <div className="product-grid">
          {plantsArray.map((categoryObj, index) => (
            <div key={index}>
              <h1 className="plantname_heading">
                <div className="plant_heading">{categoryObj.category}</div>
              </h1>
              <div className="product-list">
                {categoryObj.plants.map((plant, plantIndex) => {
                  const disabled = addedToCart[plant.name] && isItemInCart(plant.name);
                  return (
                    <div className="product-card" key={plantIndex}>
                      <img className="product-image" src={plant.image} alt={plant.name} />
                      <div className="product-title">{plant.name}</div>
                      <div className="product-description">{plant.description}</div>
                      <div className="product-price">{plant.cost}</div>
                      <button
                        className={`product-button ${disabled ? 'added-to-cart' : ''}`}
                        onClick={() => handleAddToCart(plant)}
                        disabled={disabled}
                      >
                        {disabled ? 'Agregado al Carrito' : 'Agregar al Carrito'}
                      </button>
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      ) : (
        <CartItem onContinueShopping={handleContinueShopping} />
      )}
    </div>
  );
}

export default ProductList;
