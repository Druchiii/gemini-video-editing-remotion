import {Composition} from 'remotion';
import {Film} from './Film';
import {Cover} from './components/Cover';
import {FPS, FULL_FRAMES, WIDTH, HEIGHT} from './timeline';
export const Root = () => (
  <>
    <Composition id="GeminiVideoEditing" component={Film} width={WIDTH} height={HEIGHT} fps={FPS} durationInFrames={FULL_FRAMES} defaultProps={{}} />
    <Composition id="Cover16x9" component={Cover} width={WIDTH} height={HEIGHT} fps={FPS} durationInFrames={1} />
  </>
);
