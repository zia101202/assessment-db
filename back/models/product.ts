import { Schema, model, Document, Types, models } from 'mongoose';

interface ProductTypes extends Document {
  name: string;
  price: number;
  category: string;
  vendor: Types.ObjectId;
}

const productSchema = new Schema<ProductTypes>({
  name: {
    type: String,
    required: true,
  },
  price: {
    type: Number,
    required: true,
  },
  category: {
    type: String,
    required: true,
  },
  vendor: {
    type: Schema.Types.ObjectId,
    ref: 'User',
    required: true,
  },
});

// Register or reuse the Product model
const Product = models.Product || model<ProductTypes>('Product', productSchema);

export default Product;

