import ProductPage from "@/components/ProductPage";
import { getProductById } from "@/actions/useractions";

const page = async ({ params }) => {
  const { id } = await params;

  const product = await getProductById(id);

  return <ProductPage product={product} />;
};

export default page;