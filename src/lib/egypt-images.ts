/**
 * Egyptian-themed images served straight from Wikimedia Commons
 * (public domain / CC0 — see credits below). Hot-linked, not stored in the repo.
 */
const W = "https://upload.wikimedia.org/wikipedia/commons/thumb/";

export const EGYPT_IMG = {
  osiris: `${W}1/1b/The_judgement_of_the_dead_in_the_presence_of_Osiris.jpg/1280px-The_judgement_of_the_dead_in_the_presence_of_Osiris.jpg`,
  sphinx: `${W}d/d2/The_Great_Sphinx,_Pyramids_of_Gizeh-1839%29_by_David_Roberts,_RA.jpg/1280px-The_Great_Sphinx,_Pyramids_of_Gizeh-1839%29_by_David_Roberts,_RA.jpg`,
  wedjat: `${W}7/76/Wedjat_eye_amulet_MET_23.10.47_EGDP017176.jpg/1280px-Wedjat_eye_amulet_MET_23.10.47_EGDP017176.jpg`,
  pyramids: `${W}3/3b/Spelterini_Pyramids.jpg/1280px-Spelterini_Pyramids.jpg`,
  abusimbel: `${W}c/c9/David_Roberts_Aboo_Simbel.jpg/1280px-David_Roberts_Aboo_Simbel.jpg`,
  heart: `${W}e/ee/BD_Weighing_of_the_Heart.jpg/1280px-BD_Weighing_of_the_Heart.jpg`,
  hunefer: `${W}1/17/Book_of_the_Dead_of_Hunefer_sheet_2.jpg/1280px-Book_of_the_Dead_of_Hunefer_sheet_2.jpg`,
  philae: `${W}e/ef/Roberts%26Haghe_The_hypaethral_Temple_at_Philae_called_the_bed_of_Pharoah.jpg/1280px-Roberts%26Haghe_The_hypaethral_Temple_at_Philae_called_the_bed_of_Pharoah.jpg`,
  anubis: `${W}e/e4/Anubis_Weighing_the_Heart%2C_Tomb_of_Nakhtamun_MET_33.8.21_EGDP019648_Cropped.jpg/1280px-Anubis_Weighing_the_Heart%2C_Tomb_of_Nakhtamun_MET_33.8.21_EGDP019648_Cropped.jpg`,
  edfu: `${W}3/38/Temple_of_Horus_at_Edfu%2C_Edfu%2C_AG%2C_EGY_%2848022476408%29.jpg/1280px-Temple_of_Horus_at_Edfu%2C_Edfu%2C_AG%2C_EGY_%2848022476408%29.jpg`,
} as const;

export const EGYPT_CREDIT = "Image: Wikimedia Commons (public domain / CC0)";
