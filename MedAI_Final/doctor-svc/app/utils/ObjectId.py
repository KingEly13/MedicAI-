from bson import ObjectId

def str_object_id(doc: dict) -> dict:
    if "_id" in doc:
        doc["id"] = str(doc["_id"])
        doc.pop("_id")  # optionnel, pour ne pas envoyer _id
    if "user_id" in doc and isinstance(doc["user_id"], ObjectId):
        doc["user_id"] = str(doc["user_id"])
    return doc
