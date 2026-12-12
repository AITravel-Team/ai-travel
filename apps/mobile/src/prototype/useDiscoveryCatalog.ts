import destinationStories from '../features/discovery/poi71DestinationStories.json';
import completedEditorial from '../features/discovery/poi71Editorial.json';
import { matchEditorial, categoryLabel } from '../features/discovery/catalogEditorial';
import { useCallback, useEffect, useRef, useState } from 'react';
import { pois } from '../mocks/fixtures';
import type { DiscoveryCatalogState } from '../features/discovery/discoveryState';
import { TravelApi } from '../services/travelApi';
import { createResearchDiscoveryCatalog } from '../features/discovery/researchDiscovery';
import researchRecords from '../features/discovery/discoveryResearchCatalog.json';
import editorialContent from '../features/discovery/discoveryContentData.json';
// Editorial research preview is feature-local; never a published catalog or planner whitelist.
const researchCatalog = createResearchDiscoveryCatalog(researchRecords, editorialContent);
export function useDiscoveryCatalog({ researchPreview = false }: { researchPreview?: boolean } = {}) {
  // Explicit research preview stays separate from the six-POI AI test catalog.
  const url = researchPreview ? undefined : process.env.EXPO_PUBLIC_API_URL?.trim();
  const localCatalog = researchPreview ? researchCatalog : pois;
  const [state, setState] = useState<DiscoveryCatalogState>(
    url ? { status: 'loading' } : { status: 'ready', catalog: localCatalog },
  );
  const active = useRef<AbortController | null>(null);
  const reload = useCallback(() => {
    if (!url) {
      setState({ status: 'ready', catalog: localCatalog });
      return;
    }
    active.current?.abort();
    const controller = new AbortController();
    active.current = controller;
    setState({ status: 'loading' });
    void (async () => {
      let timedOut=false;
      const deadline=setTimeout(()=>{timedOut=true;controller.abort();if(active.current===controller)setState({status:'error'});},25000);
      try {
        const catalog = await new TravelApi(url, async () => {
          throw new Error('HASH_NOT_USED_FOR_CATALOG');
        }).catalogItems(controller.signal);
        if (!controller.signal.aborted)
          setState({
            status: 'ready',
            catalog: catalog.map((p) => {
              const completed=completedEditorial.find(c=>c.id===p.id);
              const story=destinationStories.pois.find(c=>c.poiId===p.id&&c.id===p.id);
              const previous=matchEditorial(p.name,editorialContent);
              const photo=completed?.images.find(i=>/^https:\/\//.test(i.uri)&&i.author&&i.license&&i.sourceUrl);
              return ({
              id: p.id,
              name: p.name,
              region: p.region,
              tags: p.tags,
              coordinates: p.coordinates,
              openingHours: null,
              visitDuration: null,
              estimatedPrice: null,
              // Legacy Discovery projection cannot represent field-level evidence/basis. Do not overclaim.
              catalogSnapshot: p,
              discoveryContent: completed?{
                category:categoryLabel(p.tags),summary:story?.summary??completed.summary??previous?.summary??'',
                paragraphs:completed.descriptionParagraphs??previous?.paragraphs??[],
                address:completed.address??previous?.address??null,
                photo:photo??previous?.photo??null,
                sources:completed.editorialSources?.length?completed.editorialSources:previous?.sources??[],
                ...(completed.visitNotes?{notice:completed.visitNotes}:{}),
              }:previous??{category:categoryLabel(p.tags),summary:'',paragraphs:[],address:null,photo:null,sources:[]},
              evidence: { status: 'unknown' as const, source: p.provenance.source },
            });}),
          });
      } catch {
        if (active.current===controller&&(!controller.signal.aborted||timedOut)) setState({ status: 'error' });
      } finally {
        clearTimeout(deadline);
      }
    })();
  }, [url, localCatalog]);
  useEffect(() => {
    if (url) reload();
    return () => { active.current?.abort(); active.current=null; };
  }, [reload, url]);
  return { state, reload };
}
