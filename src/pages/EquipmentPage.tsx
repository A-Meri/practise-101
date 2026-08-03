import {
  useEffect,
  useState,
  type ChangeEvent,
  type SubmitEvent,
  useMemo,
} from "react";
import { createEquipment, getEquipment } from "../services/equipmentService";
import { type Equipment } from "../types/Equipment";
import EquipmentList from "../components/equipments/EquipmentList";

export default function EquipmentPage() {
  const [equipment, setEquipment] = useState<Equipment[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [search, setSearch] = useState<string>("");
  const [form, setForm] = useState({
    name: "",
    phone: "",
    city: "",
  });

  useEffect(() => {
    async function fetchEquipment() {
      try {
        const data = await getEquipment();
        setEquipment(data);
      } catch (error) {
        if (error instanceof Error) {
          setError(error.message);
        } else {
          setError("Unexpected error");
        }
      } finally {
        setIsLoading(false);
      }
    }

    fetchEquipment();
  }, []);

  function handleSearch(e: ChangeEvent<HTMLInputElement>) {
    const { value } = e.target;
    setSearch(value);
  }

  function handleInputChange(e: ChangeEvent<HTMLInputElement>) {
    const { value, name } = e.target;

    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));
  }

  const filteredEquipment = useMemo(
    () =>
      equipment.filter((item) => {
        return item.name.toLowerCase().includes(search.toLowerCase());
      }),
    [equipment, search]
  );

  async function handleSubmit(e: SubmitEvent<HTMLFormElement>) {
    e.preventDefault();

    try {
      const newEquipment = await createEquipment(form);

      setEquipment((prev) => [...prev, newEquipment]);

      setForm({
        name: "",
        phone: "",
        city: "",
      });
    } catch (error) {
      console.error(error);
    }
  }

  if (isLoading) {
    return <p>Loading...</p>;
  }

  if (error) {
    return <p>{error}</p>;
  }

  return (
    <section className="equipment__container">
      <section>
        <div className="search__container">
          <label htmlFor="searchInput"> Search </label>
          <input
            id="searchInput"
            name="search"
            type="search"
            value={search}
            autoComplete="off"
            placeholder="Search equipment..."
            onChange={handleSearch}
          />
        </div>
      </section>
      <section aria-labelledby="create-equipment-heading">
        <h2 id="create-equipment-heading">Create Equipment</h2>
        <div className="form-section__container">
          <form onSubmit={handleSubmit}>
            <label htmlFor="name">Name:</label>
            <input
              id="name"
              name="name"
              type="text"
              autoComplete="off"
              value={form.name}
              required
              onChange={handleInputChange}
            />

            <label htmlFor="phone">Phone:</label>
            <input
              id="phone"
              name="phone"
              autoComplete="off"
              type="tel"
              value={form.phone}
              onChange={handleInputChange}
            />

            <label htmlFor="city">City:</label>
            <input
              id="city"
              name="city"
              autoComplete="off"
              type="text"
              value={form.city}
              onChange={handleInputChange}
            />

            <button type="submit">Submit</button>
          </form>
        </div>
      </section>
      <EquipmentList equipment={filteredEquipment} />
    </section>
  );
}
