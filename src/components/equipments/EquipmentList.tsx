import { type Equipment } from "../../types/Equipment";
import EquipmentCard from "./EquipmentCard";

interface Props {
  equipment: Equipment[];
}

export default function EquipmentList({ equipment }: Props) {
  if (equipment.length === 0) {
    return <p>No equipment found</p>;
  }

  return (
    <div className="equipment-grid">
      {equipment.map((item) => (
        <EquipmentCard item={item} key={item.id} />
      ))}
    </div>
  );
}
