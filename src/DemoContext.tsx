import {
  createContext,
  useCallback,
  useContext,
  useState,
  type ReactNode,
} from "react"
import { inventory as initialInventory, type InventoryItem } from "./App"

export type DemoUser = {
  name: string
  nim: string
  email: string
  kind: "Mahasiswa" | "Dosen"
}
export const demoUsers: DemoUser[] = [
  {
    name: "Nadia Putri",
    nim: "K3522051",
    email: "nadia.putri@unima.ac.id",
    kind: "Mahasiswa",
  },
  {
    name: "Rizky Aditya",
    nim: "K3522068",
    email: "rizky.aditya@unima.ac.id",
    kind: "Mahasiswa",
  },
  {
    name: "Dr. Maya Lestari",
    nim: "198705142019032",
    email: "maya.lestari@unima.ac.id",
    kind: "Dosen",
  },
]

type DemoState = {
  adminAccount: AdminAccount
  setAdminAccount: React.Dispatch<React.SetStateAction<AdminAccount>>
  items: InventoryItem[]
  setItems: React.Dispatch<React.SetStateAction<InventoryItem[]>>
  users: DemoUser[]
  importUsers: () => void
  imported: boolean
  profile: DemoUser
  setProfile: (user: DemoUser) => void
}
const DemoContext = createContext<DemoState | null>(null)

export type AdminAccount = {
  name: string
  username: string
  email: string
}

export default function DemoProvider({ children }: { children: ReactNode }) {
  const [adminAccount, setAdminAccount] = useState<AdminAccount>({
    name: "Andi Saputra",
    username: "admin",
    email: "admin@unima.ac.id",
  })
  const [items, setItems] = useState<InventoryItem[]>(() => [
    ...initialInventory.map((item) => ({
      ...item,
      status: item.code === "PTIK-LAP-019" ? "Dipesan" as const : item.status,
      brand: ({
        Laptop: item.name.includes("MacBook") ? "Apple" : "Lenovo",
        Kamera: "Sony",
        Proyektor: "Epson",
        Audio: "Sennheiser",
        Tablet: "Apple",
      } as Record<string, string>)[item.category],
      specification: item.name,
      condition: item.status === "Rusak" ? "Rusak ringan" : "Baik",
      quantity: 1,
      description: `Peralatan ${item.category.toLowerCase()} untuk kegiatan akademik PTIK.`,
    })),
    {
      code: "INV-LPT-001",
      name: "Laptop ASUS",
      category: "Laptop",
      brand: "ASUS",
      specification: "Vivobook · Intel Core i5 · RAM 16 GB",
      quantity: 1,
      condition: "Baik",
      location: "Lab Komputer",
      status: "Tersedia",
    },
    {
      code: "INV-LPT-002",
      name: "Laptop ASUS",
      category: "Laptop",
      brand: "ASUS",
      specification: "Vivobook · Intel Core i5 · RAM 16 GB",
      quantity: 1,
      condition: "Baik",
      location: "Lab Komputer",
      status: "Tersedia",
    },
    {
      code: "INV-CAM-001",
      name: "Kamera Canon EOS 200D",
      category: "Kamera",
      brand: "Canon",
      specification: "EOS 200D · 24 MP · lensa kit",
      quantity: 1,
      condition: "Baik",
      location: "Ruang Peralatan",
      status: "Dipinjam",
    },
    {
      code: "INV-PRJ-001",
      name: "Proyektor Epson EB-E01",
      category: "Proyektor",
      brand: "Epson",
      specification: "EB-E01 · HDMI · 3300 lumen",
      quantity: 1,
      condition: "Baik",
      location: "Ruang Dosen",
      status: "Terlambat",
    },
  ])
  const [users, setUsers] = useState<DemoUser[]>([demoUsers[0]])
  const [imported, setImported] = useState(false)
  const [profile, setProfile] = useState(demoUsers[0])
  const importUsers = useCallback(() => {
    setUsers(demoUsers)
    setImported(true)
  }, [])
  return (
    <DemoContext.Provider
      value={{
        adminAccount,
        setAdminAccount,
        items,
        setItems,
        users,
        profile,
        setProfile,
        imported,
        importUsers,
      }}
    >
      {children}
    </DemoContext.Provider>
  )
}

export function useDemo() {
  const value = useContext(DemoContext)
  if (!value) throw new Error("DemoProvider harus tersedia.")
  return value
}
