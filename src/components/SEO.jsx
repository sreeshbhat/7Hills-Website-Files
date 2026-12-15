import React, { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { useCMS } from '../context/CMSContext';

const SEO = ({ title, description, keywords, canonical, image, type = 'website' }) => {
  const location = useLocation();
  const { siteData } = useCMS();

  useEffect(() => {
    // 1. Title
    const siteTitle = title || siteData?.seo?.home?.title || '7Hills Wall Texture (Seven Hills) | Best Wall Textures & Stonecrete in Bangalore';
    document.title = siteTitle;

    // 2. Helper to set or create meta tag
    const setMetaTag = (attribute, attrValue, content) => {
      if (!content) return;
      let element = document.querySelector(`meta[${attribute}="${attrValue}"]`);
      if (!element) {
        element = document.createElement('meta');
        element.setAttribute(attribute, attrValue);
        document.head.appendChild(element);
      }
      element.setAttribute('content', content);
    };

    // 3. Helper to set or create link tag (canonical)
    const setLinkTag = (rel, href) => {
      if (!href) return;
      let element = document.querySelector(`link[rel="${rel}"]`);
      if (!element) {
        element = document.createElement('link');
        element.setAttribute('rel', rel);
        document.head.appendChild(element);
      }
      element.setAttribute('href', href);
    };

    // Description & Keywords
    const metaDesc = description || siteData?.seo?.home?.description || 'Seven Hills Wall Texture (7Hills) is Bangalore\'s leading applicator for stonecrete plaster, pebble crete flooring, architectural concrete texture, and micro concrete for luxury villas and commercial projects.';
    const metaKeywords = keywords || siteData?.seo?.home?.keywords || 'Seven Hills Wall Texture, 7Hills Wall Texture, 7 Hills Wall Texture, Seven Hills Wall Texture Bangalore, Seven Hills Stonecrete, Wall Texture Bangalore, Stonecrete Plaster Bangalore, Pebble Crete Flooring Bangalore, Concrete Texture Bangalore, Brick Texture Bangalore, Microtopping Bangalore, Wall Texture Applicators Bangalore';

    setMetaTag('name', 'description', metaDesc);
    setMetaTag('name', 'keywords', metaKeywords);
    setMetaTag('name', 'author', '7Hills Wall Texture Bangalore (Seven Hills)');
    setMetaTag('name', 'geo.region', 'IN-KA');
    setMetaTag('name', 'geo.placename', 'Bengaluru, Karnataka, India');
    setMetaTag('name', 'geo.position', '12.9250;77.5938');
    setMetaTag('name', 'ICBM', '12.9250, 77.5938');

    // Open Graph Tags
    const fullUrl = `https://7hillswalltexture.com${location.pathname}`;
    const ogImage = image || 'https://7hillswalltexture.com/images/7hills/Stone%20Crete%20Wall%20Plaster%20Selected/Stone%20Crete%20Wall%20Plaster%201.jpeg';

    setMetaTag('property', 'og:title', siteTitle);
    setMetaTag('property', 'og:description', metaDesc);
    setMetaTag('property', 'og:url', canonical || fullUrl);
    setMetaTag('property', 'og:type', type);
    setMetaTag('property', 'og:image', ogImage);
    setMetaTag('property', 'og:site_name', '7Hills Wall Texture Bangalore');
    setMetaTag('property', 'og:locale', 'en_IN');

    // Twitter Card Tags
    setMetaTag('name', 'twitter:card', 'summary_large_image');
    setMetaTag('name', 'twitter:title', siteTitle);
    setMetaTag('name', 'twitter:description', metaDesc);
    setMetaTag('name', 'twitter:image', ogImage);

    // Canonical link
    setLinkTag('canonical', canonical || fullUrl);

  }, [title, description, keywords, canonical, image, type, location.pathname, siteData]);

  return null;
};

export default SEO;
