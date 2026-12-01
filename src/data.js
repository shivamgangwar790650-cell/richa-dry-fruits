export const products = [
  { id: 1, stock: 42, name: 'California Almonds', category: 'Almonds', weight: '500 g', price: 649, oldPrice: 799, rating: 4.9, tag: 'Bestseller', image: 'https://images.unsplash.com/photo-1508061253366-f7da158b6d46?auto=format&fit=crop&w=900&q=85', description: 'Carefully selected almonds with a delicate crunch and naturally rich flavour.' },
  { id: 2, stock: 18, name: 'Premium Cashews', category: 'Cashews', weight: '500 g', price: 599, oldPrice: 749, rating: 4.8, tag: 'Customer favourite', image: 'https://images.unsplash.com/photo-1606313564200-e75d5e30476c?auto=format&fit=crop&w=900&q=85', description: 'Creamy, delicious cashews selected for everyday snacking and special recipes.' },
  { id: 3, stock: 7, name: 'Royal Pistachios', category: 'Pistachios', weight: '250 g', price: 449, oldPrice: 549, rating: 4.9, tag: 'Premium pick', image: 'https://images.unsplash.com/photo-1518977676601-b53f82aba655?auto=format&fit=crop&w=900&q=85', description: 'A premium pistachio selection with a satisfying bite and vibrant character.' },
  { id: 4, stock: 65, name: 'Golden Raisins', category: 'Raisins', weight: '500 g', price: 299, oldPrice: 349, rating: 4.7, tag: 'Naturally sweet', image: 'https://images.unsplash.com/photo-1596591606975-97ee5cef3a1e?auto=format&fit=crop&w=900&q=85', description: 'Sweet and versatile raisins for breakfast bowls, desserts and snacking.' },
  { id: 5, stock: 4, name: 'California Walnuts', category: 'Walnuts', weight: '250 g', price: 379, oldPrice: 449, rating: 4.8, tag: 'Nutritious choice', image: 'https://images.unsplash.com/photo-1543158181-e6f9f6712055?auto=format&fit=crop&w=900&q=85', description: 'Distinctive, earthy walnuts selected for quality and freshness.' },
  { id: 6, stock: 12, name: 'Festive Gift Hamper', category: 'Gift Hampers', weight: '1 hamper', price: 1499, oldPrice: 1799, rating: 5.0, tag: 'Made for gifting', image: 'https://images.unsplash.com/photo-1549465220-1a8b9238cd48?auto=format&fit=crop&w=900&q=85', description: 'A thoughtfully arranged gift hamper for celebrations and meaningful moments.' },
]

export const categories = [
  { name: 'Almonds', caption: 'A classic everyday favourite', image: products[0].image },
  { name: 'Cashews', caption: 'Creamy, rich & satisfying', image: products[1].image },
  { name: 'Pistachios', caption: 'A little green luxury', image: products[2].image },
  { name: 'Gift Hampers', caption: 'Thoughtful gifting, beautifully done', image: products[5].image },
]
