export interface UserData {
  id: string
  username: string
  name: string
  is_active: boolean
  group_name: string
  unit_name: string
  position: string
  last_login: string
}

export interface UserDataDetail extends UserData {
  no_hp: string
  credentials: {
    id: string
    name: string
    is_assigned: boolean
  }[]
}

export interface UserDataForm {
  username: string
  password: string
  email: string
  nama: string
  no_hp: string
  group_name: string
  is_active: boolean
  photo: string
  unit_id: string
  nip: string
  pernr: string
  position: string
  unit_code: string
  unit: string
  address: string
  fax: string
  category: string
  city: string
  parent: string
  level: string
  unit_type: string
  iam_code: string
  process_category: string
}
