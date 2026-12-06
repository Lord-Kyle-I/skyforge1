#Kyle Leverence
#11/28/2026
import warnings
from io import TextIOWrapper, StringIO
from bs4 import BeautifulSoup
#Big thanks to this article for the guide
#https://dev.to/llxd/creating-a-skyrim-api-with-python-and-webscraping-36lc

#bs4 guide: https://www.crummy.com/software/BeautifulSoup/bs4/doc/
from cloudscraper import CloudScraper

import pandas as pd
import os


categories = [
    'weapons',
    'armor',
    'destruction',
    'alteration',
    'illusion',
    'conjuration',
    'perks'
]

def write_wikitables_to_file(cats):
    cloudscraper = CloudScraper()
    for cat in cats:
        if not os.path.exists(f'./html/{cat}.html'):
            html_contents = cloudscraper.get(f'https://elderscrolls.fandom.com/wiki/{cat.capitalize()}_(Skyrim)').text
            with open(f'./html/{cat}.html', 'w', encoding='utf-8') as file:
                 file.write(html_contents)

def get_dataframes(path):
    f = open(path, encoding='utf8')
    soup = BeautifulSoup(f, 'html5lib')
    tables = soup.find_all('table', attrs={'class': 'wikitable'})
    for table in tables:
        header_row = table.tr
        name = BeautifulSoup('<th>name</th>', 'xml')
        header_row.th.replace_with(name)
        spans = header_row.find_all('span')
        for span in spans:
            if span.a:
                span.replace_with(span.a['title'])
            else:
                span.replace_with(span.get_text(strip=True))
        headers = header_row.find_all('th')
        for header in headers:
            text = header.get_text(strip=True).lower().replace(' ', '_')
            new_header = BeautifulSoup(f'<th>{text}</th>','xml')
            header.replace_with(new_header)
        print(header_row)
    if len(tables) < 1:
        warnings.warn("Exiting now: No tables found")
        exit()
    return pd.read_html(StringIO((str(tables))), flavor='bs4')

def write_to_json(dataframes, path):
    if os.path.exists(path):
        os.remove(path)
    else:
        print("The file does not exist")
    for dataframe in dataframes:
        with open(path, 'a+') as file:
            dataframe.to_json(path, orient='records', lines=True, mode='a')
    lines = open(path, 'r').readlines()
    with open(path, 'w') as file:
        file.write('{\n')
        index = 0
        duplicate_index = 0
        last_name = ''
        for line in lines:
            name_target = line.index(':')
            target = line.index(',')
            name = line[name_target + 1:target].strip().lower().replace(' ', '_').replace('\'', '')
            if name == last_name:
                name = name[0:name.rindex('\"')] + str(duplicate_index) + '\"'
                duplicate_index += 1
            else:
                duplicate_index = 0
                last_name = name
            line = '{' + line[target + 1:len(line)]
            target = line.index('}')
            line = line[0:target]
            if index < len(lines) - 1:
                file.write(f'\t {name}: {line}' + '},\n')
                index += 1
            else:
                file.write(f'\t {name}: {line}' + '}\n')
        file.write('}')

def main():
    write_wikitables_to_file(categories)
    for cat in categories:
        dataframes = get_dataframes(f'./html/{cat}.html')
        write_to_json(dataframes, f'./json/{cat}.json')


main()