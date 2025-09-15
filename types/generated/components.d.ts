import type { Schema, Struct } from '@strapi/strapi';

export interface TextImageGallery extends Struct.ComponentSchema {
  collectionName: 'components_text_image_galleries';
  info: {
    displayName: 'ImageGallery';
    icon: 'landscape';
  };
  attributes: {
    Images: Schema.Attribute.Media<
      'images' | 'files' | 'videos' | 'audios',
      true
    >;
  };
}

export interface TextImageWithText extends Struct.ComponentSchema {
  collectionName: 'components_text_image_with_texts';
  info: {
    displayName: 'ImageWithText';
    icon: 'landscape';
  };
  attributes: {
    Images: Schema.Attribute.Media<
      'images' | 'files' | 'videos' | 'audios',
      true
    >;
  };
}

export interface TextTextBlock extends Struct.ComponentSchema {
  collectionName: 'components_text_text_blocks';
  info: {
    displayName: 'TextBlock';
    icon: 'alien';
  };
  attributes: {
    Body: Schema.Attribute.Blocks;
    Heading: Schema.Attribute.String;
  };
}

declare module '@strapi/strapi' {
  export module Public {
    export interface ComponentSchemas {
      'text.image-gallery': TextImageGallery;
      'text.image-with-text': TextImageWithText;
      'text.text-block': TextTextBlock;
    }
  }
}
