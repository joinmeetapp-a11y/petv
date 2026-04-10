export interface GenerationResult {
  imageUrl: string;
  type: 'watercolor-oil';
  originalImage: string;
  petName: string;
  customSignature?: string;
  styleName?: string;
}

export interface ManagedGalleryItem {
  id: string;
  url: string;
  name: string;
  animal: string;
  style: string;
  createdAt: number;
  altText?: string;
  metaDescription?: string;
}

export interface BundleItem {
  id: string;
  title: string;
  description: string;
  price: string;
  badge?: string;
  items: string[]; // List of ManagedGalleryItem IDs
}

export enum AppState {
  IDLE = 'IDLE',
  PROCESSING = 'PROCESSING',
  RESULT_ONE = 'RESULT_ONE',
  GENERATING_STYLES = 'GENERATING_STYLES',
  DOWNLOAD_READY = 'DOWNLOAD_READY',
  PRODUCT_VIEW = 'PRODUCT_VIEW',
  BUNDLE_VIEW = 'BUNDLE_VIEW'
}

export interface ProcessingStatus {
  step: string;
  progress: number;
}