import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Star, Heart, ShoppingCart } from 'lucide-react';
import { useState } from 'react';

// Import hair images
import hair1 from '@/assets/hair-1.jpg';
import hair2 from '@/assets/hair-2.jpg';
import hair3 from '@/assets/hair-3.jpg';
import hair4 from '@/assets/hair-4.jpg';
import hair5 from '@/assets/hair-5.jpg';
import hair6 from '@/assets/hair-6.jpg';
import hair7 from '@/assets/hair-7.jpg';
import hair8 from '@/assets/hair-8.jpg';
import hair9 from '@/assets/hair-9.jpg';
import hair10 from '@/assets/hair-10.jpg';

const products = [
  {
    id: 1,
    name: 'Straight Natural Black',
    image: hair1,
    originalPrice: 250,
    discountPrice: 188,
    discount: 25,
    rating: 4.9,
    reviews: 234,
    lengths: ['12"', '14"', '16"', '18"'],
    inStock: true,
  },
  {
    id: 2,
    name: 'Curly Brown Bundle',
    image: hair2,
    originalPrice: 280,
    discountPrice: 210,
    discount: 25,
    rating: 4.8,
    reviews: 189,
    lengths: ['14"', '16"', '18"', '20"'],
    inStock: true,
  },
  {
    id: 3,
    name: 'Body Wave Blonde',
    image: hair3,
    originalPrice: 320,
    discountPrice: 240,
    discount: 25,
    rating: 4.9,
    reviews: 156,
    lengths: ['16"', '18"', '20"', '22"'],
    inStock: true,
  },
  {
    id: 4,
    name: 'Deep Wave Natural',
    image: hair4,
    originalPrice: 290,
    discountPrice: 218,
    discount: 25,
    rating: 4.7,
    reviews: 201,
    lengths: ['14"', '16"', '18"'],
    inStock: true,
  },
  {
    id: 5,
    name: 'Kinky Straight',
    image: hair5,
    originalPrice: 270,
    discountPrice: 203,
    discount: 25,
    rating: 4.8,
    reviews: 178,
    lengths: ['12"', '14"', '16"', '18"'],
    inStock: false,
  },
  {
    id: 6,
    name: 'Loose Wave Brown',
    image: hair6,
    originalPrice: 300,
    discountPrice: 225,
    discount: 25,
    rating: 4.9,
    reviews: 267,
    lengths: ['16"', '18"', '20"'],
    inStock: true,
  },
  {
    id: 7,
    name: 'Water Wave Natural',
    image: hair7,
    originalPrice: 310,
    discountPrice: 233,
    discount: 25,
    rating: 4.6,
    reviews: 143,
    lengths: ['14"', '16"', '18"', '20"'],
    inStock: true,
  },
  {
    id: 8,
    name: 'Kinky Curly',
    image: hair8,
    originalPrice: 295,
    discountPrice: 221,
    discount: 25,
    rating: 4.8,
    reviews: 192,
    lengths: ['12"', '14"', '16"'],
    inStock: true,
  },
  {
    id: 9,
    name: 'Jerry Curly',
    image: hair9,
    originalPrice: 285,
    discountPrice: 214,
    discount: 25,
    rating: 4.7,
    reviews: 168,
    lengths: ['14"', '16"', '18"'],
    inStock: true,
  },
  {
    id: 10,
    name: 'Afro Kinky Natural',
    image: hair10,
    originalPrice: 275,
    discountPrice: 206,
    discount: 25,
    rating: 4.9,
    reviews: 221,
    lengths: ['12"', '14"', '16"', '18"'],
    inStock: true,
  },
];

const ProductGrid = () => {
  const [favorites, setFavorites] = useState<number[]>([]);

  const toggleFavorite = (productId: number) => {
    setFavorites(prev => 
      prev.includes(productId) 
        ? prev.filter(id => id !== productId)
        : [...prev, productId]
    );
  };

  return (
    <section id="products" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-16 animate-fade-in-up">
          <Badge className="mb-4 bg-primary/10 text-primary border-primary hover:bg-primary/20">
            Premium Collection
          </Badge>
          <h2 className="text-3xl md:text-5xl font-luxury font-bold mb-6 text-foreground">
            Our <span className="text-gradient-gold">Hair Collection</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto font-elegant">
            Discover our premium selection of 100% human hair extensions. 
            Each bundle is carefully selected for quality and beauty.
          </p>
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          {products.map((product, index) => (
            <Card 
              key={product.id} 
              className="group overflow-hidden border-0 shadow-card hover-lift bg-card animate-scale-in"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="relative overflow-hidden">
                {/* Product Image */}
                <img 
                  src={product.image} 
                  alt={product.name}
                  className="w-full h-64 object-cover transition-transform duration-500 group-hover:scale-105"
                />
                
                {/* Discount Badge */}
                {product.discount && (
                  <Badge className="absolute top-3 left-3 bg-destructive text-destructive-foreground font-bold">
                    -{product.discount}%
                  </Badge>
                )}

                {/* Stock Status */}
                {!product.inStock && (
                  <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
                    <Badge variant="secondary" className="text-lg font-bold">
                      Out of Stock
                    </Badge>
                  </div>
                )}

                {/* Heart Icon */}
                <Button
                  variant="ghost"
                  size="sm"
                  className="absolute top-3 right-3 bg-white/90 hover:bg-white h-8 w-8 p-0"
                  onClick={() => toggleFavorite(product.id)}
                >
                  <Heart 
                    className={`h-4 w-4 transition-colors ${
                      favorites.includes(product.id) 
                        ? 'text-destructive fill-destructive' 
                        : 'text-muted-foreground'
                    }`}
                  />
                </Button>
              </div>

              <CardContent className="p-6">
                {/* Product Name */}
                <h3 className="font-elegant font-bold text-lg mb-2 text-card-foreground">
                  {product.name}
                </h3>

                {/* Rating */}
                <div className="flex items-center gap-2 mb-3">
                  <div className="flex items-center">
                    <Star className="h-4 w-4 text-primary fill-primary" />
                    <span className="ml-1 text-sm font-medium">{product.rating}</span>
                  </div>
                  <span className="text-sm text-muted-foreground">
                    ({product.reviews} reviews)
                  </span>
                </div>

                {/* Lengths */}
                <div className="flex flex-wrap gap-1 mb-4">
                  {product.lengths.map((length) => (
                    <Badge 
                      key={length} 
                      variant="outline" 
                      className="text-xs border-primary/30 text-primary"
                    >
                      {length}
                    </Badge>
                  ))}
                </div>

                {/* Price */}
                <div className="flex items-center gap-2 mb-4">
                  <span className="text-2xl font-bold text-primary">
                    ${product.discountPrice}
                  </span>
                  {product.originalPrice && (
                    <span className="text-sm text-muted-foreground line-through">
                      ${product.originalPrice}
                    </span>
                  )}
                </div>

                {/* Add to Cart Button */}
                <Button 
                  className="w-full bg-secondary text-secondary-foreground hover:bg-secondary/90 font-elegant font-bold group"
                  disabled={!product.inStock}
                >
                  <ShoppingCart className="h-4 w-4 mr-2 group-hover:scale-110 transition-transform" />
                  {product.inStock ? 'Add to Cart' : 'Out of Stock'}
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* View More Button */}
        <div className="text-center mt-12 animate-fade-in-up">
          <Button 
            size="lg"
            className="bg-primary hover:bg-primary-glow text-primary-foreground font-elegant font-bold px-12 py-6 text-lg shadow-gold hover-lift"
          >
            View All Products
          </Button>
        </div>
      </div>
    </section>
  );
};

export default ProductGrid;