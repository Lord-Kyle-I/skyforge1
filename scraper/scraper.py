#Kyle Leverence
#11/28/2026
import copy
from json import JSONEncoder

import bs4.element
#Big thanks to this article for the guide
#https://dev.to/llxd/creating-a-skyrim-api-with-python-and-webscraping-36lc

#bs4 guide: https://www.crummy.com/software/BeautifulSoup/bs4/doc/
from bs4 import BeautifulSoup, ResultSet, Tag
from cloudscraper import CloudScraper

from pyparsing import empty

import json


categories = [
    'weapons',
    'armor',
    'destruction',
    'alteration',
    'illusion',
    'conjuration',
    'perks'
]

def main():
    pages = get_wikitables(categories)
    if pages[0][1] is empty:
        exit()
    write_wikitables_to_json(pages)



def write_wikitables_to_json(pages: list[tuple[str, ResultSet[Tag]]]):
    # test = populate_tables(pages[0][1])
    for page in pages:
        root = populate_tables(page[1])
        root.clean()
        # json = TableEncoder().encode(root)
        # print(root)
        with open(f'../vue-project/src/data/{page[0]}.json', 'w') as file:
        # #     # file.write(json_str)
            json.dump(root, fp=file, indent=4, cls=TableEncoder)




#Result set is the wikitables in the page !
def populate_tables(wikitables: ResultSet[Tag],
                   category_table=None, current_table=None, current_tag=None,ret=None):
    if not wikitables and ret is None:
        exit()

    if ret is None:
        ret = Table('')
    header_row = wikitables[0].find_next('tr')
    if current_tag is None:
        current_tag = header_row.find_next('tr')
    row_headers = []
    for header in header_row.find_all('th'):
        for a in header.find_all('a'):
            if 'coin' in a['href'].lower():
                row_headers.append('coin')
            elif 'damage' in a['href'].lower():
                row_headers.append('damage')
            elif 'encumbrance' in a['href'].lower():
                row_headers.append('encumbrance')
        for s in header.stripped_strings:
            row_headers.append(s.lower().replace(' ', ''))

    if category_table is not None:
        if current_table is not None:
            row_obj = Item()
            for i in range(1, len(row_headers), 1):
                setattr(row_obj, row_headers[i], current_tag.contents[i].text.strip().replace(' ', ''))
            name = ''
            name = combat("result = current_tag.td.a['title'].lower()",
                   {"current_tag": current_tag, "result": name},
                   "result = current_tag.td",
                          "result = current_tag.td.a",
                          "result = current_tag.td.a['title']")
            setattr(current_table, name, row_obj)
            next_tr = current_tag.find_next_sibling('tr')
            if next_tr is not None:
                return populate_tables(wikitables, category_table, current_table, next_tr, ret)
            else:
                wikitables.pop(0)
                if len(wikitables) > 0:
                    next_category_name = ''
                    #previous due to pop
                    next_category_name = combat("result = wikitables[0].find_previous('h2').find('span')['id'].lower()",
                                                {"wikitables": wikitables, "result": next_category_name},
                                                "result = wikitables[0].find_previous('h2')",
                                                "result = wikitables[0].find_previous('h2').find('span')",
                                                "result = wikitables[0].find_previous('h2').find('span')['id']")
                    current_table.add_to_parent()
                    if next_category_name == category_table.name:
                        next_category_name = combat("result = wikitables[0].find_previous('h3').find('span')['id'].lower()",
                                                    {"wikitables": wikitables, "result": next_category_name},
                                                    "result = wikitables[0].find_previous('h3')",
                                                    "result = wikitables[0].find_previous('h3').find('span')",
                                                    "result = wikitables[0].find_previous('h3').find('span')['id']")
                        return populate_tables(wikitables, category_table=category_table, ret=ret)
                    else:
                        current_table.parent.add_to_parent()
                        return populate_tables(wikitables, ret=ret)
                else:
                    return ret
        else:
            category_name = ''
            category_name = combat("result = wikitables[0].find_previous('h3').find('span')['id'].lower()",
                               {"wikitables": wikitables, "result": category_name},
                               "result = wikitables[0].find_previous('h3')",
                               "result = wikitables[0].find_previous('h3').find('span')",
                               "result = wikitables[0].find_previous('h3').find('span')['id']")
            subcat_table = Table(category_name, parent=category_table)
            category_table.children.append(subcat_table)
            return populate_tables(wikitables, category_table=category_table, current_table=subcat_table, ret=ret)
    else:
        category_name=''
        category_name = combat("result = wikitables[0].find_previous('h2').find('span')['id'].lower()",
               {"wikitables": wikitables, "result": category_name},
               "result = wikitables[0].find_previous('h2')",
               "result = wikitables[0].find_previous('h2').find('span')",
               "result = wikitables[0].find_previous('h2').find('span')['id']")
        cat_table = Table(category_name, parent=ret)
        ret.children.append(cat_table)
        return populate_tables(wikitables, cat_table, ret=ret)





def get_wikitables(cats) -> list[tuple[str, ResultSet[Tag]]]:
    cloudscraper = CloudScraper()
    html_contents = []
    for cat in cats:
        html_contents.append((cat, cloudscraper.get(f'https://elderscrolls.fandom.com/wiki/{cat.capitalize()}_(Skyrim)').text))
    wikitables = []
    for html_content in html_contents:
        wikitables.append((html_content[0], BeautifulSoup(html_content[1], 'html.parser').find_all('table',
                                                                                                   attrs={'class': 'wikitable'})))
    return wikitables


#must be in order
def combat(full_expression: str, calls: dict, *checks: str):
    for check in checks:
        exec(check, calls)
        if calls['result'] is None:
            return "notfound"
    exec(full_expression, calls)
    return calls['result']



class Table:
    def __init__(self, name, parent=None, children=None):
        if children is None:
            children = []
        self.name = name
        self.parent = parent
        self.children = children

    def add_to_parent(self):
        setattr(self.parent, self.name, self)

    def clean(self):
        for child in self.children:
            child.clean()
        self.__delattr__('name')
        self.__delattr__('parent')

    def __iter__(self):
        self.remaining_steps = len(self.children)
        self.index = 0
        return self

    def __next__(self):
        while self.remaining_steps > 0:
            ret = self.children[self.index]
            self.remaining_steps -= 1
            self.index += 1
            if type(ret) is Table:
                return ret
        raise StopIteration


class Item:
    pass


class TableEncoder(JSONEncoder):
    def default(self, obj):
        return obj.__dict__




if __name__ == '__main__':
    main()



