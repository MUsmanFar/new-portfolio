import {site} from '@/lib/content';
import {ArrowIcon} from './UiIcons';

export default function MarketplaceLinks({variant='cards',heading='ALSO FIND ME ON'}:{variant?:'cards'|'compact'|'floating';heading?:string}){
 return <nav className={'marketplace-links marketplace-'+variant} aria-label={variant==='compact'?'Marketplace profiles':heading}>
  {variant!=='compact'&&<span className="eyebrow">{heading}</span>}
  {site.marketplaceLinks.map(link=><a key={link.name} href={link.url} target="_blank" rel="noopener noreferrer" aria-label={link.name+' — '+link.label} title={link.name+' — '+link.label}>
   <span className={'marketplace-brand brand-'+link.name.toLowerCase()} aria-hidden="true"><img src={link.name==='Fiverr'?'/assets/brands/fiverr.svg':link.name==='LinkedIn'?'/assets/brands/linkedin.svg':'/assets/brands/whop.ico'} alt="" width="36" height="24"/></span>
   {variant==='cards'&&<><span className="marketplace-label"><strong>{link.name}</strong><small>{link.label}</small></span><ArrowIcon/></>}
  </a>)}
 </nav>;
}
