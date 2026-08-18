import { useState } from 'react';
import { useDispatch } from 'react-redux';
import { addItem } from './CartSlice';

const plantsArray = [
  {
    category: 'Air Purifying Plants',
    plants: [
      {
        name: 'Snake Plant',
        image: 'images/snake-plant.jpg',
        description:
          'A resilient plant that thrives on neglect and filters indoor air day and night.',
        cost: '$15.00',
      },
      {
        name: 'Spider Plant',
        image: 'images/spider-plant.jpg',
        description:
          'An easy-to-grow classic with arching green and white leaves, perfect for hanging baskets.',
        cost: '$12.00',
      },
      {
        name: 'Peace Lily',
        image: 'images/peace-lily.jpg',
        description:
          'Elegant white blooms and glossy dark leaves that help purify the air around you.',
        cost: '$18.00',
      },
      {
        name: 'Boston Fern',
        image: 'images/boston-fern.jpg',
        description:
          'A lush, feathery fern that loves humidity and bright indirect light.',
        cost: '$14.00',
      },
      {
        name: 'ZZ Plant',
        image: 'images/zz-plant.jpg',
        description:
          'Glossy, waxy leaves that tolerate low light and irregular watering with ease.',
        cost: '$20.00',
      },
      {
        name: 'Pothos',
        image: 'images/pothos.jpg',
        description:
          'A vining beauty with heart-shaped leaves, ideal for shelves, desks, and trailing pots.',
        cost: '$11.00',
      },
    ],
  },
  {
    category: 'Aromatic Plants',
    plants: [
      {
        name: 'Lavender',
        image: 'images/lavender.jpg',
        description:
          'Fragrant purple blooms with a calming, soothing aroma that relaxes any room.',
        cost: '$16.00',
      },
      {
        name: 'Jasmine',
        image: 'images/jasmine.jpg',
        description:
          'Sweetly scented white flowers that perfume an entire room with their delicate fragrance.',
        cost: '$19.00',
      },
      {
        name: 'Rosemary',
        image: 'images/rosemary.jpg',
        description:
          'A woody herb with a pine-like fragrance, great for cooking and aromatherapy.',
        cost: '$13.00',
      },
      {
        name: 'Mint',
        image: 'images/mint.jpg',
        description:
          'Fresh, cooling aroma perfect for teas, desserts, and brightening any windowsill.',
        cost: '$9.00',
      },
      {
        name: 'Lemon Balm',
        image: 'images/lemon-balm.jpg',
        description:
          'Bright lemony scent that calms the mind and naturally repels pesky insects.',
        cost: '$10.00',
      },
      {
        name: 'Basil',
        image: 'images/basil.jpg',
        description:
          'A sweetly aromatic herb that is an essential addition to any kitchen garden.',
        cost: '$8.00',
      },
    ],
  },
  {
    category: 'Medicinal Plants',
    plants: [
      {
        name: 'Aloe Vera',
        image: 'images/aloe-vera.jpg',
        description:
          'A succulent whose soothing gel is treasured for burns, sunburns, and skincare.',
        cost: '$17.00',
      },
      {
        name: 'Echinacea',
        image: 'images/echinacea.jpg',
        description:
          'A vibrant purple coneflower widely known for supporting the immune system.',
        cost: '$21.00',
      },
      {
        name: 'Calendula',
        image: 'images/calendula.jpg',
        description:
          'Golden petals traditionally used in soothing salves, creams, and herbal teas.',
        cost: '$12.00',
      },
      {
        name: 'Catnip',
        image: 'images/catnip.jpg',
        description:
          'A feline favorite with calming properties enjoyed by cats and humans alike.',
        cost: '$10.00',
      },
      {
        name: 'Marigold',
        image: 'images/marigold.jpg',
        description:
          'Bright cheerful blooms with a long history of traditional medicinal uses.',
        cost: '$9.00',
      },
      {
        name: 'Chamomile',
        image: 'images/chamomile.jpg',
        description:
          'Daisy-like flowers that brew into a relaxing bedtime tea and gentle remedy.',
        cost: '$14.00',
      },
    ],
  },
];

function ProductList() {
  const dispatch = useDispatch();
  const [addedToCart, setAddedToCart] = useState({});

  const handleAddToCart = (product) => {
    dispatch(addItem(product));
    setAddedToCart((prevState) => ({
      ...prevState,
      [product.name]: true,
    }));
  };

  return (
    <div className="product-page">
      <h1>Plants</h1>
      <div className="product-grid">
        {plantsArray.map((category, index) => (
          <div key={index}>
            <h2>{category.category}</h2>
            <div className="product-list">
              {category.plants.map((plant, plantIndex) => (
                <div className="product-card" key={plantIndex}>
                  <img
                    className="product-image"
                    src={plant.image}
                    alt={plant.name}
                  />
                  <div className="product-title">{plant.name}</div>
                  <div className="product-description">{plant.description}</div>
                  <div className="product-cost">{plant.cost}</div>
                  <button
                    className="product-button"
                    onClick={() => handleAddToCart(plant)}
                    disabled={addedToCart[plant.name] === true}
                  >
                    {addedToCart[plant.name] ? 'Added to Cart' : 'Add to Cart'}
                  </button>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default ProductList;
