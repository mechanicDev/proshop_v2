import { Card, CardBody } from "react-bootstrap";

const Product = ({ product }) => {
  return (
    <Card className="my-3 p-3 rounded">
      <a href={`product/${product._id}`}>
        <Card.Img src={product.image} variant="top"></Card.Img>
      </a>
      <a href={`product/${product._id}`}></a>

      <CardBody>
        <strong>{product.name}</strong>
      </CardBody>

      <Card.Text>
        <Card.Text as="h3">${product.price}</Card.Text>
      </Card.Text>
    </Card>
  );
};

export default Product;
