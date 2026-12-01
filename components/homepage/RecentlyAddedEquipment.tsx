import { getFourRecentlyAddedEquipments } from "@/lib/api/equipments"
import type { IEquipment } from "@/types/equipmentTypes"

import RecentlyAddedGrid from "./RecentlyAddedGrid"

const RecentlyAddedEquipment = async () => {
  let equipment: IEquipment[] = []

  try {
    const data = await getFourRecentlyAddedEquipments()
    equipment = Array.isArray(data) ? data : []
  } catch (error) {
    console.error("Failed to load recently added equipment:", error)
  }

  return <RecentlyAddedGrid equipment={equipment} />
}

export default RecentlyAddedEquipment
