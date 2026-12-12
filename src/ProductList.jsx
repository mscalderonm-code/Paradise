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

  const booksArray = [
    {
      category: 'Ficción y Literatura Clásica',
      books: [
        {
          name: 'Cien Años de Soledad',
          image: 'https://cdn.pixabay.com/photo/2015/11/19/21/10/glasses-1052010_1280.jpg',
          description: 'La obra maestra del realismo mágico de Gabriel García Márquez.',
          cost: '$18',
        },
        {
          name: '1984',
          image: 'https://cdn.pixabay.com/photo/2016/09/10/17/18/book-1659717_1280.jpg',
          description: 'Distopía clásica de George Orwell sobre vigilancia y libertad.',
          cost: '$15',
        },
        {
          name: 'El Principito',
          image: 'https://cdn.pixabay.com/photo/2015/07/27/20/16/book-863418_1280.jpg',
          description: 'Un relato poético sobre la amistad, el amor y la esencia de la vida.',
          cost: '$12',
        },
        {
          name: 'Orgullo y Prejuicio',
          image: 'https://cdn.pixabay.com/photo/2014/09/05/18/32/old-books-436498_1280.jpg',
          description: 'La inolvidable novela romántica y social de Jane Austen.',
          cost: '$16',
        },
        {
          name: 'Crónica de una Muerte Anunciada',
          image: 'https://cdn.pixabay.com/photo/2016/02/16/21/07/books-1204029_1280.jpg',
          description: 'Intriga y destino en una de las novelas más atrapantes de García Márquez.',
          cost: '$14',
        },
        {
          name: 'La Sombra del Viento',
          image: 'https://cdn.pixabay.com/photo/2017/08/06/22/01/books-2596809_1280.jpg',
          description: 'Un misterio literario ambientado en la Barcelona de posguerra.',
          cost: '$20',
        },
      ],
    },
    {
      category: 'Desarrollo Personal y Negocios',
      books: [
        {
          name: 'Hábitos Atómicos',
          image: 'https://cdn.pixabay.com/photo/2015/09/05/21/51/reading-925589_1280.jpg',
          description: 'Cambios pequeños que generan resultados extraordinarios en tu rutina.',
          cost: '$22',
        },
        {
          name: 'Piense y Hágase Rico',
          image: 'https://cdn.pixabay.com/photo/2018/01/17/18/43/book-3088775_1280.jpg',
          description: 'Principios fundamentales de mentalidad y éxito financiero.',
          cost: '$17',
        },
        {
          name: 'El Poder del Ahora',
          image: 'https://cdn.pixabay.com/photo/2016/11/29/07/22/bible-1868070_1280.jpg',
          description: 'Una guía práctica para la atención plena y la paz interior.',
          cost: '$19',
        },
        {
          name: 'Padre Rico, Padre Pobre',
          image: 'https://cdn.pixabay.com/photo/2015/11/19/21/14/book-1052023_1280.jpg',
          description: 'Lecciones clave sobre educación financiera e inversión.',
          cost: '$18',
        },
        {
          name: 'Cómo Ganar Amigos e Influir',
          image: 'https://cdn.pixabay.com/photo/2016/03/26/22/21/books-1281581_1280.jpg',
          description: 'El clásico de Dale Carnegie sobre comunicación y liderazgo.',
          cost: '$16',
        },
        {
          name: 'El Club de las 5 de la Mañana',
          image: 'https://cdn.pixabay.com/photo/2017/07/02/09/03/books-2463779_1280.jpg',
          description: 'Controla tus mañanas e impulsa tu productividad diaria.',
          cost: '$21',
        },
      ],
    },
    {
      category: 'Ciencia, Historia y Tecnología',
      books: [
        {
          name: 'Sapiens: De Animales a Dioses',
          image: 'https://cdn.pixabay.com/photo/2016/08/24/16/20/books-1617327_1280.jpg',
          description: 'Una breve historia de la humanidad escrita por Yuval Noah Harari.',
          cost: '$24',
        },
        {
          name: 'Breves Respuestas a Grandes Preguntas',
          image: 'https://cdn.pixabay.com/photo/2015/06/02/12/59/book-794978_1280.jpg',
          description: 'Las reflexiones finales de Stephen Hawking sobre el universo.',
          cost: '$20',
        },
        {
          name: 'Cosmos',
          image: 'https://cdn.pixabay.com/photo/2017/08/07/19/07/books-2606859_1280.jpg',
          description: 'Un viaje fascinante por la astronomía y la evolución de la ciencia.',
          cost: '$23',
        },
        {
          name: 'Código Limpio (Clean Code)',
          image: 'https://cdn.pixabay.com/photo/2016/11/19/14/00/code-1839406_1280.jpg',
          description: 'Manual de estilo y buenas prácticas para el desarrollo de software.',
          cost: '$30',
        },
        {
          name: 'Homo Deus',
          image: 'https://cdn.pixabay.com/photo/2016/03/09/09/14/books-1245690_1280.jpg',
          description: 'Una mirada al futuro de la humanidad y la inteligencia artificial.',
          cost: '$25',
        },
        {
          name: 'El Gen Egoísta',
          image: 'https://cdn.pixabay.com/photo/2018/07/01/20/01/book-3510326_1280.jpg',
          description: 'Obra fundamental sobre biología evolutiva de Richard Dawkins.',
          cost: '$19',
        },
      ],
    },
  ];

  const handleAddToCart = (book) => {
    dispatch(addItem(book));
    setAddedToCart((prevState) => ({
      ...prevState,
      [book.name]: true,
    }));
  };

  const handleBooksClick = (e) => {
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

  const isItemInCart = (bookName) => {
    return cartItems.some((item) => item.name === bookName);
  };

  return (
    <div>
      {/* Barra de navegación */}
      <nav className="navbar">
        <div className="tag">
          <div className="luxury">
            <img
              src="https://cdn.pixabay.com/photo/2016/09/10/17/18/book-1659717_1280.jpg"
              alt="Logo Paradise"
              style={{ width: '50px', height: '50px', borderRadius: '50%', objectFit: 'cover' }}
            />
            <a href="#home" onClick={(e) => { e.preventDefault(); onHomeClick(); }}>
              <div>
                <h3>Paradise</h3>
                <i>Donde cada página cobra vida</i>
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
            <a href="#books" onClick={handleBooksClick}>
              Libros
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

      {/* Vista condicional: Listado de Libros o Carrito */}
      {!showCart ? (
        <div className="product-grid">
          {booksArray.map((categoryObj, index) => (
            <div key={index}>
              <h1 className="plantname_heading">
                <div className="plant_heading">{categoryObj.category}</div>
              </h1>
              <div className="product-list">
                {categoryObj.books.map((book, bookIndex) => {
                  const disabled = addedToCart[book.name] && isItemInCart(book.name);
                  return (
                    <div className="product-card" key={bookIndex}>
                      <img className="product-image" src={book.image} alt={book.name} />
                      <div className="product-title">{book.name}</div>
                      <div className="product-description">{book.description}</div>
                      <div className="product-price">{book.cost}</div>
                      <button
                        className={`product-button ${disabled ? 'added-to-cart' : ''}`}
                        onClick={() => handleAddToCart(book)}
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
