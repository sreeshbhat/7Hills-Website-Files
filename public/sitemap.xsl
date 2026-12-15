<?xml version="1.0" encoding="UTF-8"?>
<xsl:stylesheet version="1.0" 
                xmlns:html="http://www.w3.org/TR/REC-html40"
                xmlns:sitemap="http://www.sitemaps.org/schemas/sitemap/0.9"
                xmlns:xsl="http://www.w3.org/1999/XSL/Transform">
  <xsl:output method="html" version="1.0" encoding="UTF-8" indent="yes"/>
  <xsl:template match="/">
    <html xmlns="http://www.w3.org/1999/xhtml" lang="en">
      <head>
        <title>XML Sitemap | Seven Hills Wall Texture (7Hills) Bangalore</title>
        <meta http-equiv="Content-Type" content="text/html; charset=utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <style type="text/css">
          * {
            box-sizing: border-box;
            margin: 0;
            padding: 0;
          }
          body {
            font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif;
            color: #1e293b;
            background-color: #f8fafc;
            padding: 30px 20px;
            line-height: 1.5;
          }
          .container {
            max-width: 1080px;
            margin: 0 auto;
            background: #ffffff;
            border-radius: 12px;
            box-shadow: 0 4px 20px rgba(0, 0, 0, 0.06);
            overflow: hidden;
            border: 1px solid #e2e8f0;
          }
          .header {
            background: linear-gradient(135deg, #0f172a 0%, #1e293b 100%);
            color: #ffffff;
            padding: 32px 36px;
            border-bottom: 4px solid #d97706;
          }
          .header h1 {
            font-size: 26px;
            font-weight: 700;
            letter-spacing: -0.5px;
            margin-bottom: 8px;
            display: flex;
            align-items: center;
            gap: 12px;
          }
          .header h1 span.badge {
            background: #d97706;
            color: #ffffff;
            font-size: 13px;
            font-weight: 600;
            padding: 4px 10px;
            border-radius: 6px;
            text-transform: uppercase;
            letter-spacing: 0.5px;
          }
          .header p {
            color: #94a3b8;
            font-size: 14px;
            max-width: 780px;
          }
          .stats-bar {
            background: #f1f5f9;
            padding: 14px 36px;
            display: flex;
            justify-content: space-between;
            align-items: center;
            border-bottom: 1px solid #e2e8f0;
            font-size: 13px;
            color: #64748b;
          }
          .stats-bar strong {
            color: #0f172a;
          }
          .table-wrapper {
            overflow-x: auto;
            padding: 12px 24px 24px 24px;
          }
          table {
            width: 100%;
            border-collapse: collapse;
            margin-top: 12px;
            font-size: 14px;
          }
          th {
            background-color: #f8fafc;
            color: #475569;
            font-weight: 600;
            text-align: left;
            padding: 12px 14px;
            border-bottom: 2px solid #e2e8f0;
            text-transform: uppercase;
            font-size: 12px;
            letter-spacing: 0.5px;
          }
          td {
            padding: 14px;
            border-bottom: 1px solid #f1f5f9;
            color: #334155;
            vertical-align: middle;
          }
          tr:hover td {
            background-color: #f8fafc;
          }
          a {
            color: #2563eb;
            text-decoration: none;
            font-weight: 500;
            word-break: break-all;
          }
          a:hover {
            color: #1d4ed8;
            text-decoration: underline;
          }
          .priority-tag {
            display: inline-block;
            padding: 3px 8px;
            border-radius: 4px;
            font-weight: 600;
            font-size: 12px;
            background: #e0f2fe;
            color: #0369a1;
          }
          .priority-tag.high {
            background: #fef3c7;
            color: #b45309;
          }
          .priority-tag.highest {
            background: #dcfce7;
            color: #15803d;
          }
          .freq-tag {
            text-transform: capitalize;
            color: #64748b;
            font-size: 13px;
          }
          .footer {
            padding: 20px 36px;
            background: #ffffff;
            border-top: 1px solid #e2e8f0;
            display: flex;
            justify-content: space-between;
            align-items: center;
            font-size: 13px;
            color: #64748b;
          }
          .footer a {
            color: #d97706;
          }
        </style>
      </head>
      <body>
        <div class="container">
          <div class="header">
            <h1>
              Seven Hills Wall Texture (7Hills)
              <span class="badge">XML Sitemap</span>
            </h1>
            <p>
              This is the official XML Sitemap for <strong>Seven Hills Wall Texture</strong> (7Hills Wall Texture, Bangalore, India). 
              It is structured according to the Sitemaps Protocol for search engines like Google and Bing, and styled for easy browsing.
            </p>
          </div>

          <div class="stats-bar">
            <div>
              <span>Indexed URLs: </span>
              <strong><xsl:value-of select="count(sitemap:urlset/sitemap:url)"/> Pages</strong>
            </div>
            <div>
              <span>Canonical Domain: </span>
              <strong>https://7hillswalltexture.com</strong>
            </div>
          </div>

          <div class="table-wrapper">
            <table>
              <thead>
                <tr>
                  <th style="width: 50px;">#</th>
                  <th>URL (Page Address)</th>
                  <th style="width: 140px;">Frequency</th>
                  <th style="width: 110px;">Priority</th>
                  <th style="width: 130px;">Last Modified</th>
                </tr>
              </thead>
              <tbody>
                <xsl:for-each select="sitemap:urlset/sitemap:url">
                  <tr>
                    <td>
                      <xsl:value-of select="position()"/>
                    </td>
                    <td>
                      <a href="{sitemap:loc}" target="_blank">
                        <xsl:value-of select="sitemap:loc"/>
                      </a>
                    </td>
                    <td>
                      <span class="freq-tag">
                        <xsl:value-of select="sitemap:changefreq"/>
                      </span>
                    </td>
                    <td>
                      <xsl:variable name="priority" select="sitemap:priority"/>
                      <span>
                        <xsl:attribute name="class">
                          <xsl:choose>
                            <xsl:when test="$priority = '1.0'">priority-tag highest</xsl:when>
                            <xsl:when test="$priority &gt;= '0.85'">priority-tag high</xsl:when>
                            <xsl:otherwise>priority-tag</xsl:otherwise>
                          </xsl:choose>
                        </xsl:attribute>
                        <xsl:value-of select="sitemap:priority"/>
                      </span>
                    </td>
                    <td>
                      <xsl:value-of select="sitemap:lastmod"/>
                    </td>
                  </tr>
                </xsl:for-each>
              </tbody>
            </table>
          </div>

          <div class="footer">
            <div>
              © 2026 <strong>Seven Hills Wall Texture (7Hills Bangalore)</strong>. All rights reserved.
            </div>
            <div>
              Website: <a href="https://7hillswalltexture.com" target="_blank">7hillswalltexture.com</a>
            </div>
          </div>
        </div>
      </body>
    </html>
  </xsl:template>
</xsl:stylesheet>
