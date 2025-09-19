// Mapping of local asset imports to Cloudinary public IDs
// This enables automatic Cloudinary usage for existing images

// Team member images
import klausFritzImage from "@assets/generated_images/Klaus_Fritz_portrait_photo_c8417da3.png";
import mariaSchneiderImage from "@assets/generated_images/Maria_Schneider_portrait_photo_e44c8757.png";
import thomasMuellerImage from "@assets/generated_images/Thomas_Müller_portrait_photo_466650aa.png";
import sarahWeberImage from "@assets/generated_images/Sarah_Weber_portrait_photo_a2e3bd51.png";
import michaelKoenigImage from "@assets/generated_images/Michael_König_portrait_photo_31623b66.png";
import lisaHoffmannImage from "@assets/generated_images/Lisa_Hoffmann_portrait_photo_f3e78cfa.png";

// Hero and background images
import greenhouseImage from "@assets/generated_images/Greenhouse_interior_hero_image_99425e7f.png";

// Service images
import landscapingImage from "@assets/generated_images/Landscaping_service_image_586a28e6.png";

// Plant category images
import flowersImage from "@assets/generated_images/Colorful_flower_display_9f95a12a.png";
import herbsImage from "@assets/generated_images/Fresh_herb_garden_display_0c45df1b.png";
import treesImage from "@assets/generated_images/Tree_nursery_display_5dd513d6.png";
import vegetablesImage from "@assets/generated_images/Vegetable_seedling_display_dc9a83be.png";

// Asset mapping - maps local imports to Cloudinary public IDs
// When Cloudinary is available, OptimizedImage will use these IDs instead of local assets
export const assetToCloudinaryMap: Record<string, string> = {
  // Team member portraits - using predictable public IDs in gaertnerei-fritz folder
  [klausFritzImage]: 'gaertnerei-fritz/Klaus_Fritz_portrait_photo',
  [mariaSchneiderImage]: 'gaertnerei-fritz/Maria_Schneider_portrait_photo',
  [thomasMuellerImage]: 'gaertnerei-fritz/Thomas_Müller_portrait_photo',
  [sarahWeberImage]: 'gaertnerei-fritz/Sarah_Weber_portrait_photo',
  [michaelKoenigImage]: 'gaertnerei-fritz/Michael_König_portrait_photo',
  [lisaHoffmannImage]: 'gaertnerei-fritz/Lisa_Hoffmann_portrait_photo',
  
  // Hero and service images
  [greenhouseImage]: 'gaertnerei-fritz/Greenhouse_interior_hero_image',
  [landscapingImage]: 'gaertnerei-fritz/Landscaping_service_image',
  
  // Plant category images
  [flowersImage]: 'gaertnerei-fritz/Colorful_flower_display',
  [herbsImage]: 'gaertnerei-fritz/Fresh_herb_garden_display',
  [treesImage]: 'gaertnerei-fritz/Tree_nursery_display',
  [vegetablesImage]: 'gaertnerei-fritz/Vegetable_seedling_display',
};

// Helper function to get Cloudinary URL for a local asset
export function getCloudinaryUrl(
  src: string, 
  transformations: {
    width?: number;
    height?: number;
    crop?: string;
    quality?: string;
  } = {}
): string {
  const cloudName = import.meta.env.VITE_CLOUDINARY_CLOUD_NAME;
  
  // Debug logging in development
  if (import.meta.env.DEV) {
    console.log('🖼️ getCloudinaryUrl called with src:', src);
    console.log('🔗 Available mappings:', Object.keys(assetToCloudinaryMap));
    console.log('🌩️ Cloudinary cloud name:', cloudName);
  }
  
  // If no Cloudinary config, return original
  if (!cloudName) {
    if (import.meta.env.DEV) console.log('❌ No Cloudinary cloud name, using original src');
    return src;
  }

  // Check if we have a mapping for this asset
  const publicId = assetToCloudinaryMap[src];
  if (!publicId) {
    // No mapping found, return original asset
    if (import.meta.env.DEV) console.log('❌ No mapping found for src, using original:', src);
    return src;
  }
  
  if (import.meta.env.DEV) console.log('✅ Found mapping:', src, '->', publicId);

  // Build transformation string
  const { width, height, crop = 'auto', quality = 'auto' } = transformations;
  let params = `f_auto,q_${quality}`;
  
  if (width) params += `,w_${width}`;
  if (height) params += `,h_${height}`;
  if (crop) params += `,c_${crop}`;
  if (crop === 'auto' || crop === 'fill') params += ',g_auto';

  return `https://res.cloudinary.com/${cloudName}/image/upload/${params}/${publicId}`;
}

// Check if Cloudinary is available and configured
export function isCloudinaryAvailable(): boolean {
  return !!import.meta.env.VITE_CLOUDINARY_CLOUD_NAME;
}