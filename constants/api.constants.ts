export const API_ENDPOINTS = {
  // Auth
  LOGIN: '/api/auth/login',
  CREATE_OPERATOR: '/api/operator',
  LOGOUT: '/api/auth/logout',

  // Operator
  GET_OPERATOR: '/api/operator/:id',
  UPDATE_OPERATOR: '/api/operator/:id',
  
  // Fleets
  GET_FLEETS_BY_OWNER: '/api/fleets/by-owner',
  GET_FLEET_BY_ID: '/api/fleets/:id',

  // Search & Permissions
  SEARCH_VEHICLE_BY_RC: '/api/fleets/search',
  GET_OPERATOR_PERMISSIONS: '/api/operator-permissions',
  SEND_VEHICLE_REQUEST: '/api/operator/vehicle-request',
  GET_VEHICLE_REQUESTS: '/api/operator/get-vehicle-requests',
} as const;