# Liquid-Filter "resize": liefert Bilder auf Netlify verkleinert aus.
#
# Verwendung im Layout:
#   {{ item.background_image | resize: 800 }}
#
# Auf Netlify (Umgebungsvariable NETLIFY=true beim Build) wird daraus
#   /.netlify/images?url=%2Fuploads%2Fbild.jpg&w=800
# Netlify verkleinert das Bild beim ersten Abruf, speichert es zwischen
# und liefert je nach Browser automatisch WebP oder AVIF aus.
#
# Lokal (jekyll serve) und in der CloudCannon-Vorschau bleibt die URL unverändert.
require "erb"

module ImageResizeFilter
  def resize(url, width = 1600)
    return url if url.nil? || url.to_s.strip.empty?
    return url unless ENV["NETLIFY"] == "true"

    path = url.to_s.strip
    # nur eigene Bilder (z. B. /uploads/...), keine externen URLs
    return url unless path.start_with?("/") && !path.start_with?("//")
    # SVG und GIF unverändert lassen
    return url if path.downcase.end_with?(".svg", ".gif")

    "/.netlify/images?url=#{ERB::Util.url_encode(path)}&w=#{width.to_i}"
  end
end

Liquid::Template.register_filter(ImageResizeFilter)