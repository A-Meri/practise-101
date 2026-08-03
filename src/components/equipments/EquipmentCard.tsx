import { type Equipment } from "../../types/Equipment";

interface Props {
  item: Equipment;
}

export default function EquipmentCard({ item }: Props) {
  return (
    <article className="card">
      <h2 className="card__name">{item.name}</h2>
      <section className="card__address">
        <h3 className="card__address-location">Location:</h3>
        <ul className="card__address-details">
          <li>House: {item.address.suite}</li>
          <li>Street: {item.address.street}</li>
          <li>City: {item.address?.city ?? "Unknown location"}</li>
          <li>Postcode: {item.address.zipcode}</li>
        </ul>
      </section>

      <h3 className="card__company">
        Company:{` `}
        <span>{item.company?.name ?? "No company"}</span>
      </h3>
      <p className="card__contacts">
        Contact: {` `}
        <a href={`tel:${item.phone}`} aria-label={`Call ${item.name}`}>
          {item.phone}
        </a>
      </p>
    </article>
  );
}
