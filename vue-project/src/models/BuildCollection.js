
import { db } from '@/firebase/firebase.js'
import {
    collectionGroup,
    query,
    doc,
    where,
    collection,
    addDoc
} from "firebase/firestore";
import Build from "@/models/Build.js";


class BuildCollection {
    static collectionRef = collection(db, Build.collectionName)



    static allBuilds() {
        return  query(
            BuildCollection.collectionRef
        ).withConverter(Build)
    }

    static specificBuild(id) {
        return doc(db, "BuildCollection", id).withConverter(Build)
    }

    static async addBuild(build) {
        await addDoc(BuildCollection.collectionRef, build.toFirestore())
    }
}

export default BuildCollection