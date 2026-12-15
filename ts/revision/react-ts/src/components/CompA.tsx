interface CompAProps {
  name: string;
  price: number;
  isSpecial?: boolean;
}

function CompA({ name, price, isSpecial = false }: CompAProps) {
  return (
    <article>
      <h2>
        {name} {isSpecial && <span>*</span>}
      </h2>
      <p>{price}</p>
    </article>
  );
}
export default CompA;
