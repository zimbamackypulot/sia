import type { Schema, Struct } from '@strapi/strapi';

export interface SubCategoryPurchaseOrderLines extends Struct.ComponentSchema {
  collectionName: 'components_sub_category_purchase_order_lines';
  info: {
    displayName: 'Purchase_Order_Lines';
  };
  attributes: {
    LineTotal: Schema.Attribute.Decimal;
    QuantityOrdered: Schema.Attribute.Integer;
    ReceiveStatus: Schema.Attribute.Boolean;
    UnitPriceAtOrder: Schema.Attribute.Integer;
  };
}

export interface SubCategoryPurchaseOrders extends Struct.ComponentSchema {
  collectionName: 'components_sub_category_purchase_orders';
  info: {
    displayName: 'Purchase_Orders';
  };
  attributes: {
    OrderDate: Schema.Attribute.DateTime;
    PaymentStatus: Schema.Attribute.Enumeration<
      ['Pending', 'Paid', 'Cancelling']
    >;
    RecievedDate: Schema.Attribute.DateTime;
    TotalAmount: Schema.Attribute.Integer;
  };
}

export interface SubCategoryRepeatableCategory extends Struct.ComponentSchema {
  collectionName: 'components_sub_category_repeatable_categories';
  info: {
    displayName: 'repeatable_category';
  };
  attributes: {
    BrandName: Schema.Attribute.String;
    DosageForm: Schema.Attribute.Enumeration<['Mg 250', 'Mg 350', 'Mg 500']>;
    GenericName: Schema.Attribute.String;
    Manufacturer: Schema.Attribute.Blocks;
    medicine_category: Schema.Attribute.Relation<
      'oneToOne',
      'api::medicine.medicine'
    >;
    Purchase_Order_Lines: Schema.Attribute.Component<
      'sub-category.purchase-order-lines',
      false
    >;
    Stock_Inventory: Schema.Attribute.Component<
      'sub-category.stock-inventory',
      false
    >;
    Strength: Schema.Attribute.Integer;
  };
}

export interface SubCategoryStockInventory extends Struct.ComponentSchema {
  collectionName: 'components_sub_category_stock_inventories';
  info: {
    displayName: 'Stock_Inventory';
  };
  attributes: {
    BatchNumber: Schema.Attribute.String;
    Expiry_Date: Schema.Attribute.DateTime;
    LastRestockDate: Schema.Attribute.DateTime;
    medicine_categories: Schema.Attribute.Relation<
      'oneToMany',
      'api::medicine.medicine'
    >;
    QuantityOnHand: Schema.Attribute.Integer;
    Storagelocation: Schema.Attribute.String;
  };
}

export interface SubCategorySuppliers extends Struct.ComponentSchema {
  collectionName: 'components_sub_category_suppliers';
  info: {
    displayName: 'Suppliers';
  };
  attributes: {
    EmailAddress: Schema.Attribute.Email;
    LicenseNumber: Schema.Attribute.String;
    PhoneNumber: Schema.Attribute.Integer;
    SupplierName: Schema.Attribute.String;
  };
}

declare module '@strapi/strapi' {
  export module Public {
    export interface ComponentSchemas {
      'sub-category.purchase-order-lines': SubCategoryPurchaseOrderLines;
      'sub-category.purchase-orders': SubCategoryPurchaseOrders;
      'sub-category.repeatable-category': SubCategoryRepeatableCategory;
      'sub-category.stock-inventory': SubCategoryStockInventory;
      'sub-category.suppliers': SubCategorySuppliers;
    }
  }
}
