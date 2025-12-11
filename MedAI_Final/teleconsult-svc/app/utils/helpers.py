from bson import ObjectId

def convert_doc(doc):
    doc = dict(doc)
    for k, v in doc.items():
        if isinstance(v, ObjectId):
            doc[k] = str(v)
        elif isinstance(v, list):
            doc[k] = [convert_doc(i) if isinstance(i, dict) else i for i in v]
        elif isinstance(v, dict):
            doc[k] = convert_doc(v)
    if "_id" in doc:
        doc["id"] = str(doc["_id"])
    return doc
