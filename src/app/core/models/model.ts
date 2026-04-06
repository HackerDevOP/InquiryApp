export interface IRegisterRequest {
  userId: number
  fullName: string
  email: string
  password: string
  role: string
  isActive: boolean
}

// api response interfaces
export interface IResponseUser {
  success: boolean
  message: string
  result: Result[]
}

export interface Result {
  userId: number
  fullName: string
  email: string
  password: any
  role: string
  isActive: boolean
  inquiriesList: InquiriesList[]
}

export interface InquiriesList {
  inquiryId: number
  customerName: string
  customerEmail: any
  subject: string
  messageBody: any
  status: string
  assignedToUserId: number
  imagePath: File
  createdAt?: string
  resolvedAt?: string
  agentName: any
}