# Chirpy 7.5 hardcodes the viewport. Keep its other settings and allow pinch zoom.
Jekyll::Hooks.register [:pages, :documents], :post_render do |item|
  next unless item.output_ext == '.html'

  item.output = item.output.sub(/<meta\b[^>]*\bname=["']viewport["'][^>]*>/i) do |tag|
    tag.sub(/\buser-scalable=no\b,?\s*/i, '')
  end
end
