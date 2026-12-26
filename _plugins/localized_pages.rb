# English keeps the existing URLs, including the support and privacy URLs in
# the stores. Give every translation a permanent, crawlable page without JS.
class LocalizedPages < Jekyll::Generator
  priority :high

  def generate(site)
    originals = site.pages.select { |page| page.data['key'] }
    site.config.fetch('languages').each_key do |lang|
      prefix = lang == 'en' ? '' : "/#{lang}"
      ui = site.data.fetch('ui').fetch(lang)
      originals.each do |original|
        key = original.data.fetch('key')
        meta = case key
               when 'home' then ui
               when 'guides' then { 'title' => ui.fetch('guideTitle'), 'description' => ui.fetch('guideIntro') }
               when 'contact' then site.data.fetch('support').fetch(lang)
               else site.data.fetch('legal').fetch(key).fetch(lang)
               end
        path = original.url
        page = prefix.empty? ? original : add_page(site, prefix + path, original.content)
        localize(page, key, lang, prefix, path, meta)
      end

      site.config.fetch('guide_paths').each do |key, slug|
        guide = site.data.fetch('guides').fetch(key).fetch(lang)
        path = "/guides/#{slug}/"
        page = add_page(site, prefix + path, '{{ page.article | markdownify }}')
        localize(page, key, lang, prefix, path, guide)
        page.data.merge!('layout' => 'guide', 'article' => guide.fetch('body'))
      end
    end
  end

  def add_page(site, url, content)
    # Jekyll caches parsed Liquid by source path, not by permalink.
    source = url.delete_prefix('/').sub(%r{/$}, '/index.html')
    page = Jekyll::PageWithoutAFile.new(site, site.source, File.dirname(source), File.basename(source))
    page.content = content
    site.pages << page
    page
  end

  def localize(page, key, lang, prefix, path, meta)
    page.data.merge!('layout' => 'default', 'key' => key, 'lang' => lang,
                     'prefix' => prefix, 'route' => path, 'permalink' => prefix + path,
                     'title' => meta.fetch('title'), 'description' => meta.fetch('description'))
  end
end
