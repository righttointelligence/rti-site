"""Parse both official XML formats with Python's standard library."""
import json
import sys
from xml.etree import ElementTree as ET


def field(node, path):
    value = (node.findtext(path) or "").strip()
    if not value:
        raise ValueError(f"Missing {path} in {node.tag}")
    return value


clerk, senators = map(ET.fromstring, json.load(sys.stdin))
if field(clerk, "title-info/congress-num") != "119":
    raise ValueError("House roster is not for the 119th Congress")
committee, = [c for c in clerk.findall("committees/committee") if c.get("comcode") == "IF00"
              or "Energy and Commerce" in c.findtext("committee-fullname", "")]
minority = field(clerk, "title-info/minority")
buildings = {"CHOB": "Cannon", "LHOB": "Longworth", "RHOB": "Rayburn"}
house = []
for member in clerk.findall("members/member"):
    info = member.find("member-info")
    if not info.findtext("bioguideID") and not info.findtext("official-name"):
        continue  # The Clerk retains vacant seats in the roster.
    member_id = field(info, "bioguideID")
    assignment = member.find(f"committee-assignments/committee[@comcode='{committee.attrib['comcode']}']")
    row = dict(id=member_id, name=field(info, "official-name"), state=info.find("state").attrib["postal-code"],
               district=field(member, "statedistrict")[-2:], party=field(info, "party"), phone=field(info, "phone"),
               office=f"{field(info, 'office-room')} {buildings[field(info, 'office-building')]} House Office Building",
               url=f"https://clerk.house.gov/members/{member_id}", energyAndCommerce=assignment is not None)
    if assignment is not None:
        if assignment.get("leadership"):
            row["ecRole"] = assignment.attrib["leadership"]
        elif assignment.get("rank") == "1" and field(info, "caucus") == minority:
            row["ecRole"] = "Ranking Member"
    house.append(row)

senate = [dict(id=field(m, "bioguide_id"), name=f"{field(m, 'first_name')} {field(m, 'last_name')}",
               state=field(m, "state"), party=field(m, "party"), phone=field(m, "phone"),
               office=field(m, "address"), url=field(m, "website")) for m in senators.findall("member")]
if not senate or not any(m["energyAndCommerce"] for m in house):
    raise ValueError("Missing Senate or Energy and Commerce roster")
json.dump(dict(house=house, senate=senate), sys.stdout)
