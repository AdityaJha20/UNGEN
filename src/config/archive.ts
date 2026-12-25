import aiWorkspaceCollage from '../assets/images/ai_workspace_collage.webp'
import communityCollage from '../assets/images/community_collage.webp'
import galleryBtsSet from '../assets/images/gallery_bts_set.webp'
import galleryCampaignBillboard from '../assets/images/gallery_campaign_billboard.webp'
import galleryCulturePosters from '../assets/images/gallery_culture_posters.webp'
import galleryExperimentRiso from '../assets/images/gallery_experiment_riso.webp'
import galleryPhotoPortrait from '../assets/images/gallery_photo_portrait.webp'
import galleryStudioTable from '../assets/images/gallery_studio_table.webp'
import manifestoCollage from '../assets/images/manifesto_collage.webp'
import productionCollage from '../assets/images/production_collage.webp'
import signalsCollage from '../assets/images/signals_collage.webp'
import strategyCollage from '../assets/images/strategy_collage.webp'

export const ARCHIVE = [
  { id: 'ARC-001', title: 'Studio Worktable & 16mm Reels', cat: 'STUDIO', col: 'The Studio', span: 'md:col-span-8', aspect: 'aspect-video', img: galleryStudioTable, tags: 'table, reels, storyboards, color, concept', desc: 'Overhead concept study of physical storyboards, film canisters, and studio notebooks.', badge: 'FEATURED CONCEPT' },
  { id: 'ARC-002', title: 'Modular Sound Portrait', cat: 'PHOTOGRAPHY', col: 'Human Stories', span: 'md:col-span-4', aspect: 'aspect-[3/4]', img: galleryPhotoPortrait, tags: 'portrait, sound, synth, electric blue', desc: 'Editorial portrait concept exploring independent sound artists in industrial spaces.', badge: 'PORTRAIT' },
  { id: 'ARC-003', title: '16mm Camera Rig — Studio Floor', cat: 'BEHIND THE SCENES', col: 'Creative Process', span: 'md:col-span-4', aspect: 'aspect-[3/4]', img: galleryBtsSet, tags: '16mm, camera, set, lime tape, rigging', desc: 'Behind-the-scenes concept visual of camera prep on raw concrete with acid-lime marks.', badge: 'CONCEPT BTS' },
  { id: 'ARC-004', title: 'Signals in Motion — Broadcast Collage', cat: 'FILMS & MOTION', col: 'Moving Images', span: 'md:col-span-8', aspect: 'aspect-video', img: signalsCollage, tags: 'motion, film, broadcast, signals, reel', desc: 'Key frame collage from the Signals in Motion concept anthology.', badge: 'MOVING IMAGES' },
  { id: 'ARC-005', title: 'Risograph Grid Experiment 04', cat: 'EXPERIMENTS', col: 'Visual Experiments', span: 'md:col-span-4', aspect: 'aspect-square', img: galleryExperimentRiso, tags: 'risograph, print, collage, halftone, grid', desc: 'Tactile paper-and-ink risograph study testing brutalist grid tension.', badge: 'EXPERIMENT' },
  { id: 'ARC-006', title: 'Architectural Campaign Frame', cat: 'CAMPAIGNS', col: 'Campaign Frames', span: 'md:col-span-4', aspect: 'aspect-[4/3]', img: galleryCampaignBillboard, tags: 'billboard, outdoor, campaign, concrete', desc: 'Outdoor architectural campaign concept rendered in red and electric blue.', badge: 'CAMPAIGN' },
  { id: 'ARC-007', title: 'Wheatpaste Culture Wall', cat: 'ART & CULTURE', col: 'Campaign Frames', span: 'md:col-span-4', aspect: 'aspect-[3/2]', img: galleryCulturePosters, tags: 'posters, street, culture, typography', desc: 'Street-level graphic poster layering study in cream, black, lime, and red.', badge: 'ART & CULTURE' },
  { id: 'ARC-008', title: 'Production Unit Mixed-Media', cat: 'CREATIVE PRODUCTION', col: 'Creative Process', span: 'md:col-span-6', aspect: 'aspect-[4/3]', img: productionCollage, tags: 'production, crew, lighting, collage', desc: 'Visual language study for bespoke independent production crews.', badge: 'PRODUCTION' },
  { id: 'ARC-009', title: 'People Before Platforms Collage', cat: 'ART & CULTURE', col: 'Human Stories', span: 'md:col-span-6', aspect: 'aspect-[4/3]', img: communityCollage, tags: 'community, collective, people, culture', desc: 'Editorial collage celebrating independent creators and shared curiosity.', badge: 'COLLECTIVE' },
  { id: 'ARC-010', title: 'Strategy & Positioning Blueprint', cat: 'STUDIO', col: 'The Studio', span: 'md:col-span-4', aspect: 'aspect-square', img: strategyCollage, tags: 'strategy, gtm, positioning, blueprint', desc: 'Foundational strategic collage pairing sharp inquiry with editorial form.', badge: 'STRATEGY' },
  { id: 'ARC-011', title: 'UNGEN.AI Thinking Lab Collage', cat: 'EXPERIMENTS', col: 'Visual Experiments', span: 'md:col-span-4', aspect: 'aspect-square', img: aiWorkspaceCollage, tags: 'ai, thinking, questions, prototype', desc: 'Visual identity study for the human-led UNGEN.AI inquiry workspace.', badge: 'AI LAB' },
  { id: 'ARC-012', title: 'Creative Rebellion Manifesto Frame', cat: 'FILMS & MOTION', col: 'Moving Images', span: 'md:col-span-4', aspect: 'aspect-square', img: manifestoCollage, tags: 'manifesto, rebellion, humanity, film', desc: 'Full-bleed dark editorial composition anchoring the studio manifesto.', badge: 'MANIFESTO' },
]
