import { type Equipment } from "../types/Equipment";

interface CreateEquipmentRequest {
  name: string;
  phone: string;
  city: string;
}

export async function getEquipment(): Promise<Equipment[]> {
  try {
    const res = await fetch("https://jsonplaceholder.typicode.com/users");
    if (!res.ok) {
      throw new Error("Failed to get the data");
    }
    const data = await res.json();

    return data.map((item: any) => ({
      id: item.id,
      name: item.name,
      status: "Operational",
      phone: item.phone,
      company: item.company,
      address: item.address,
    }));
  } catch (error) {
    console.error(`Failed due to data error - ${error}`);
    throw error;
  }
}

export async function createEquipment(
  data: CreateEquipmentRequest
): Promise<Equipment> {
  try {
    const res = await fetch("https://jsonplaceholder.typicode.com/users", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(data),
    });

    if (!res.ok) {
      throw new Error("Failed to create equipment");
    }

    const item = await res.json();
    return {
      id: item.id,
      name: item.name,
      phone: item.phone,
      status: "Operational",
      company: {
        name: "Unknown",
        catchPhrase: "",
        bs: "",
      },
      address: {
        street: "",
        suite: "",
        city: item.city,
        zipcode: "",
        geo: {
          lat: "",
          lng: "",
        },
      },
    };
  } catch (error) {
    console.error("Failed to create", error);
    throw error;
  }
}
