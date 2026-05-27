import { Plane, Wallet } from "lucide-vue-next"

const urls = {
  KEYS:{
    GET: 'get',
    POST: 'post',
    PUT: 'put',
    DELETE: 'delete',
  },
  auth: {
    login: '/login',
  },
  admins: {
    list: '/superadmin/admins',
    create: '/superadmin/create-admin',
  },
  wallet: {
    list: '/superadmin/wallets',
    update: '/superadmin/wallet/update',
    transactions: '/superadmin/wallet/transactions',
  },
  plans: {
    list: '/plans',
    create: '/plans',
    update: '/plans',
    delete: '/plans',
  },
}

export default urls