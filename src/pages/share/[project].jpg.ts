// The picture shown when a project's link is shared: 1200 x 630, made from the
// project's lead image (`share` in src/data/site.ts). Photos fill the frame.
// Cut-outs, such as phones and laptops, sit on white with space around them.
import type { APIRoute, GetStaticPaths } from 'astro';
import sharp from 'sharp';
import { projects } from '../../data/site';

const width = 1200;
const height = 630;

export const getStaticPaths = (() =>
  projects.map(({ href, share }) => ({ params: { project: href.slice(1) }, props: { file: share.file } }))) satisfies GetStaticPaths;

export const GET: APIRoute = async ({ props }) => {
  const source = sharp(`src/assets/images/${props.file}`);
  const { hasAlpha } = await source.metadata();
  const picture = hasAlpha
    ? sharp({ create: { width, height, channels: 3, background: '#ffffff' } }).composite([
        { input: await source.trim().resize({ width: 1080, height: 550, fit: 'inside' }).toBuffer() },
      ])
    : source.resize(width, height);
  return new Response(new Uint8Array(await picture.jpeg({ quality: 88 }).toBuffer()));
};
