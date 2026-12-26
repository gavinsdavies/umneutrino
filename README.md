# UM Neutrino Research Group Website

The official website for the UM Neutrino research group at the University of Mississippi's Department of Physics & Astronomy.

🌐 **Live Site:** [https://umneutrino.org](https://umneutrino.org)

## Technology

- [Jekyll](https://jekyllrb.com) 4.3, on Ruby 3.0 or later
- [Bootstrap](https://getbootstrap.com) 5.3.3, vendored in `_sass/bootstrap`
- [Leaflet](https://leafletjs.com) for the map on the People page

Brand colours and type sizes are Sass variables at the top of
`assets/css/main.scss`. The site's own components are in `_sass/site.scss`.

## Building Locally

### Prerequisites

- Ruby 3.0 or higher
- Bundler gem
- Git

### Installation

1. Clone the repository:
   ```bash
   git clone https://github.com/gavinsdavies/umneutrino.git
   cd umneutrino
   ```

2. Install dependencies:
   ```bash
   bundle install
   ```

3. Run the development server:
   ```bash
   bundle exec jekyll serve --livereload
   ```

4. Open your browser to `http://localhost:4000`

The `--livereload` flag automatically refreshes your browser when you make changes.

### Building for Production

To generate the static site:

```bash
bundle exec jekyll build
```

The compiled site will be in the `_site/` directory (gitignored). If you've
been running `jekyll serve` and switch to `jekyll build` (or vice versa), or
just see unexpected stale content, run `bundle exec jekyll clean` first to
clear `_site/` and `.jekyll-cache` before rebuilding.

## Project Structure

```
├── _data/           # YAML data files (team, publications, news, research)
├── _includes/       # Reusable HTML components
├── _layouts/        # Page templates
├── _pages/          # Markdown content pages
├── _sass/           # Sass stylesheets
├── assets/          # Images, CSS, JavaScript
│   ├── css/
│   ├── images/
│   └── js/
├── _config.yml      # Jekyll configuration
└── Gemfile          # Ruby dependencies
```

## Editing content

| To change | Edit |
|---|---|
| People (current) | `_data/team_members.yml` |
| Alumni | `_data/alumni.yml`, `_data/alumni_visitors.yml` |
| Research groups and their tabs | `_data/groups.yml`, and one page each in `_pages/` |
| Experiments | `_data/research.yml`, and one page each in `_pages/` |
| Software and tutorials | `_data/software.yml` |
| Papers | `_data/publist.yml` |
| News | `_data/news.yml` |
| Menu | `_includes/header.html` |

Each data file starts with a comment that lists its fields. Leave out anything
you do not have: a missing photo, link or date is skipped, so there is no need
for placeholders.

To add a person:

```yaml
- name: Example Person
  position: Ph.D. student
  role: grad          # faculty, postdoc, grad or undergrad
  group: davies       # a key from groups.yml
  dates: Since August 2026
  experiments:
    - DUNE
```

To add a group, add it to `_data/groups.yml`, give its faculty member the same
`group` key, and copy one of the group pages, such as `_pages/quinn.md`.

The oscillation figure uses `assets/js/nuosclab-physics.js`, an unmodified copy
of `web/physics.js` from [nuosclab](https://github.com/gavinsdavies/nuosclab).
Replace the file to update it.

## Deployment

This site can be deployed to:

- **GitHub Pages** - Automatic deployment from `gh-pages` branch
- **Netlify** - Connect your repository for automatic builds
- **Any static hosting** - Upload the `_site/` directory

## Credits

Originally inspired by the [Allan Lab](https://github.com/allanlab/allanlab) website template (MIT licensed). The site has since been substantially rewritten and extended for the UM Neutrino group's specific needs, and no longer shares a GitHub fork relationship with that template.

## License

Copyright © 2019-2026 UM Neutrino Research Group, University of Mississippi.

Code released under the [MIT License](https://opensource.org/licenses/MIT).

## Contact

**Dr. Gavin S. Davies**  
University of Mississippi  
Department of Physics & Astronomy  
222 Lewis Hall  
University, MS 38677  
USA

Email: gavin.s.davies@gmail.com
