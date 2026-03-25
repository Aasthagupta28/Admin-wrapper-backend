/*eslint-disable*/

import { In } from 'typeorm'

// Define common columns used across multiple entities
const commonColumns = ['id', 'name']

// Define common columns for relations, extending commonColumns
const commonRelationColumns = [...commonColumns, 'code']

// Export the main object defining allowed entities
export const ESSENTIAL_DATA_ALLOWED_ENTITIES = {
  // Entities using commonColumns directly
  vessel_types: { columnsAllowed: commonColumns, conditionPropertiesAllowed: [] },
  vessel_services: { columnsAllowed: commonColumns, conditionPropertiesAllowed: [] },
  vessel_pet_options: { columnsAllowed: commonColumns, conditionPropertiesAllowed: [] },
  websites: { columnsAllowed: [...commonColumns, 'status', 'title', 'url', 'signature', 'tel', 'fax', 'address'], conditionPropertiesAllowed: [] },
  // websites: { columnsAllowed: [...commonColumns, 'fig_name', 'signature', ], conditionPropertiesAllowed: ['fig_name'] },
  countries: { columnsAllowed: [...commonColumns, 'iso2', 'iso3'], conditionPropertiesAllowed: [] },
  continents: { columnsAllowed: commonColumns, conditionPropertiesAllowed: [] },
  regions: { columnsAllowed: commonColumns, conditionPropertiesAllowed: [] },
  car_rental_vehicle_types: { columnsAllowed: commonColumns, conditionPropertiesAllowed: [] },
  payment_banks: { columnsAllowed: commonColumns, conditionPropertiesAllowed: [] },
  payment_card_types: { columnsAllowed: commonColumns, conditionPropertiesAllowed: [] },
  payment_gateways: { columnsAllowed: commonColumns, conditionPropertiesAllowed: [] },
  facilities: { columnsAllowed: commonColumns, conditionPropertiesAllowed: [] },
  keywords: { columnsAllowed: commonColumns, conditionPropertiesAllowed: [] },
  fuel_types: { columnsAllowed: commonColumns, conditionPropertiesAllowed: [] },
  email_events: { columnsAllowed: commonColumns, conditionPropertiesAllowed: [] },
  'ferry_notification.email_templates': { columnsAllowed: commonColumns, conditionPropertiesAllowed: ['is_tourist_custom_notification'] },
  'ferry_notification.sms_templates': { columnsAllowed: commonColumns, conditionPropertiesAllowed: ['is_tourist_custom_notification'] },

  // Entities extending commonColumns with additional fields
  aggregators: { columnsAllowed: [...commonColumns, 'code'], conditionPropertiesAllowed: [] },
  aggregator_vessels: { columnsAllowed: [...commonColumns, 'code'], conditionPropertiesAllowed: ['aggregator_id', 'company_id'] },
  conditions: { columnsAllowed: [...commonColumns, 'sign'], conditionPropertiesAllowed: [] },
  accommodation_types: { columnsAllowed: [...commonColumns, 'is_specific_type'], conditionPropertiesAllowed: [] },
  service_fee_plans: { columnsAllowed: [...commonColumns, 'is_percentage', 'website_id'], conditionPropertiesAllowed: [] },
  service_fee_types: { columnsAllowed: [...commonColumns, 'fee_charge_type', 'website_id'], conditionPropertiesAllowed: [] },
  groups: { columnsAllowed: [...commonColumns, 'parent_group_id', 'priority_order'], conditionPropertiesAllowed: [] },
  parent_groups: { columnsAllowed: [...commonColumns, 'priority_order', 'is_default', 'is_show_icons', 'is_show_description'], conditionPropertiesAllowed: [] },
  languages: { columnsAllowed: [...commonColumns, 'code', 'status', 'ports'], conditionPropertiesAllowed: [] },
  companies: { columnsAllowed: [...commonColumns, 'code', 'liknoss_umbrella'], conditionPropertiesAllowed: ['code', 'status'] },

  // Entities with fully custom columns
  islands: { columnsAllowed: ['id', 'name', 'region_id', 'ports'], relationsAllowed: ['ports'], conditionPropertiesAllowed: ['ports.id', 'ports.code'] },
  ports: { columnsAllowed: ['id', 'name', 'code', 'region_id', 'island_id'], conditionPropertiesAllowed: ['code', 'status'] },
  paypal_country_zones: { columnsAllowed: ['id', 'zone_name', 'website_id'], conditionPropertiesAllowed: [] },
  paypal_zone_transaction_fees: { columnsAllowed: ['id', 'extra_fee', 'fixed_fee', 'final_fee', 'paypal_country_zone_id'], conditionPropertiesAllowed: [] },
  affiliates: { columnsAllowed: ['id', 'username', 'full_name'], conditionPropertiesAllowed: [] },

  // Special entity with relations using the helper function
  port_offices: {
    columnsAllowed: [
      'id',
      'office_name',
      'contacts',
      'departure_island_id',
      'web_page',
      'address',
      'email',
      'companies',
      'companies.company',
      'companies.company.code',
      'departure_island',
      'departure_island.ports',
    ],
    relationsAllowed: ['companies', 'companies.company', 'contacts', 'departure_island', 'departure_island.ports'],
    conditionPropertiesAllowed: ['companies.company_id', 'companies.company.code', 'departure_island_id', 'departure_island.ports.code', 'status'],
  },
  accommodations: {
    columnsAllowed: getColumnsWithRelations([...commonColumns, 'code', 'crs_code'], ['company'], commonRelationColumns),
    conditionPropertiesAllowed: ['company.code', 'company.id', 'status'], // Allows filtering by company.code
    relationsAllowed: ['company'], // Adds company relation
  },
  discounts: {
    columnsAllowed: getColumnsWithRelations([...commonColumns, 'code'], ['company'], commonRelationColumns),
    conditionPropertiesAllowed: ['company.code', 'status'],
    relationsAllowed: ['company'],
  },
  vessels: {
    columnsAllowed: getColumnsWithRelations([...commonColumns, 'code'], ['company'], commonRelationColumns),
    conditionPropertiesAllowed: ['company.code', 'status', 'vessel_type_id'],
    relationsAllowed: ['company'],
  },
  vehicles: {
    columnsAllowed: getColumnsWithRelations([...commonColumns, 'code'], ['company'], commonRelationColumns),
    conditionPropertiesAllowed: ['company.code', 'status'],
    relationsAllowed: ['company'],
  },
  // eslint-disable-next-line
  'ferry_passenger.passenger_types': {
    columnsAllowed: getColumnsWithRelations([...commonColumns, 'code', 'need_ages', 'company_id'], ['company'], commonRelationColumns),
    conditionPropertiesAllowed: ['company.code', 'status'],
    relationsAllowed: ['company'],
  },
  routes: {
    columnsAllowed: getColumnsWithRelations(['id'], ['from_port', 'to_port'], commonRelationColumns),
    conditionPropertiesAllowed: ['from_port.code', 'to_port.code', 'status'],
    relationsAllowed: ['from_port', 'to_port'],
  },
  additional_service_items: {
    columnsAllowed: getColumnsWithRelations(
      [...commonColumns, 'code'],
      ['additional_service', 'additional_service.vessel', 'additional_service.vessel.company'],
      commonRelationColumns,
    ),
    conditionPropertiesAllowed: ['additional_service.vessel.company.code'],
    relationsAllowed: ['additional_service', 'additional_service.vessel', 'additional_service.vessel.company'],
  },
}

// Helper function to generate columns for entities with relations
function getColumnsWithRelations(baseColumns, relations, relationFields) {
  const relationColumns = relations.flatMap((rel) => relationFields.map((field) => `${rel}.${field}`))
  return [...baseColumns, ...relationColumns]
}

// Helper function to convert flat conditions to nested conditions
export function toNestedConditions(flatConditions: Record<string, any> | Record<string, any>[]) {
  const normalizeObject = (input: Record<string, any>) => {
    const nested: Record<string, any> = {}

    for (const key in input) {
      const parts = key.split('.')
      let current = nested

      for (let i = 0; i < parts.length - 1; i++) {
        const part = parts[i]
        if (!current[part]) {
          current[part] = {}
        }
        current = current[part]
      }

      const lastPart = parts[parts.length - 1]
      const value = input[key]
      current[lastPart] = Array.isArray(value) ? In(value) : value
    }

    return nested
  }

  if (Array.isArray(flatConditions)) {
    return flatConditions.map(normalizeObject)
  }

  return normalizeObject(flatConditions)
}

// Helper function to convert a flat array of select strings to a nested object
export function toNestedSelect(flatSelect: string[]): any {
  const nested = {}
  flatSelect.forEach((key) => {
    const parts = key.split('.')
    let current = nested
    for (let i = 0; i < parts.length - 1; i++) {
      const part = parts[i]
      if (!current[part]) {
        current[part] = {}
      }
      current = current[part]
    }
    current[parts[parts.length - 1]] = true
  })
  return nested
}
/* eslint-enable */
