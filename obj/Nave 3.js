import * as THREE from '../js/three.module.js';
export default function Obj12({ x, y, z }) {

    var g1 = new THREE.CylinderGeometry(4,.5,20,100);
    var m1 = new THREE.MeshLambertMaterial ({
        color: 0xEDEDED, side: THREE.DoubleSide
    });
    var mesh1 = new THREE.Mesh(g1,m1);
    //scene.add(mesh1);
    mesh1.rotation.set(-1.57,0,0);
    mesh1.position.set(0,5,0);

    var g2 = new THREE.CylinderGeometry(4,3,7,100);
    var m2 = new THREE.MeshLambertMaterial ({
        color: 0xEDEDED, side: THREE.DoubleSide
    });
    var mesh2 = new THREE.Mesh(g2,m2);
    //scene.add(mesh2);
    mesh2.rotation.set(1.57,0,0);
    mesh2.position.set(0,5,-13.5);

    var g3 = new THREE.CylinderGeometry(4,3,7,100);
    var m3 = new THREE.MeshLambertMaterial ({
        color: 0xF55E00, side: THREE.DoubleSide
    });
    var mesh3 = new THREE.Mesh(g3,m3);
    //scene.add(mesh3);
    mesh3.rotation.set(-1.57,0,0);
    mesh3.position.set(0,5,-17.5);

    var g4 = new THREE.CylinderGeometry(1,.5,2,100);
    var m4 = new THREE.MeshLambertMaterial ({
        color: 0x508499, side: THREE.DoubleSide
    });
    var mesh4 = new THREE.Mesh(g4,m4);
    //scene.add(mesh4);
    mesh4.rotation.set(-1.57,0,0);
    mesh4.position.set(0,5,11);

    var g5 = new THREE.CylinderGeometry(2,2,3,100);
    var m5 = new THREE.MeshLambertMaterial ({
        color: 0xF5AC00, side: THREE.DoubleSide
    });
    var mesh5 = new THREE.Mesh(g5,m5);
    //scene.add(mesh5);
    mesh5.rotation.set(0,0,0);
    mesh5.position.set(0,8,-13);

    var g6 = new THREE.SphereGeometry(2,50,50);
    var m6 = new THREE.MeshLambertMaterial ({
        color: 0x02C6F7, side: THREE.DoubleSide
    });
    var mesh6 = new THREE.Mesh(g6,m6);
    //scene.add(mesh6);
    mesh6.rotation.set(-1.57,0,0);
    mesh6.position.set(0,7,-6);

    var g7 = new THREE.CylinderGeometry(2,.5,3,100);
    var m7 = new THREE.MeshLambertMaterial ({
        color: 0x7D5099, side: THREE.DoubleSide
    });
    var mesh7 = new THREE.Mesh(g7,m7);
    //scene.add(mesh7);
    mesh7.rotation.set(1.57,0,0);
    mesh7.position.set(0,5,13);

    var g8 = new THREE.CylinderGeometry(2,2,1,100);
    var m8 = new THREE.MeshLambertMaterial ({
        color: 0x7D5099, side: THREE.DoubleSide
    });
    var mesh8 = new THREE.Mesh(g8,m8);
    //scene.add(mesh8);
    mesh8.rotation.set(1.57,0,0);
    mesh8.position.set(0,5,15);

    var g9 = new THREE.CylinderGeometry(.5,2,2,100);
    var m9 = new THREE.MeshLambertMaterial ({
        color: 0x7D5099, side: THREE.DoubleSide
    });
    var mesh9 = new THREE.Mesh(g9,m9);
    //scene.add(mesh9);
    mesh9.rotation.set(1.57,0,0);
    mesh9.position.set(0,5,16.5);

    var g10 = new THREE.CylinderGeometry(2,4,4,100);
    var m10 = new THREE.MeshLambertMaterial ({
        color: 0xF51400, side: THREE.DoubleSide
    });
    var mesh10 = new THREE.Mesh(g10,m10);
    //scene.add(mesh10);
    mesh10.rotation.set(1.57,0,0);
    mesh10.position.set(0,5,-22.5);

    var g11 = new THREE.CylinderGeometry(2,3,4,100);
    var m11 = new THREE.MeshLambertMaterial ({
        color: 0xD4BD00, side: THREE.DoubleSide
    });
    var mesh11 = new THREE.Mesh(g11,m11);
    //scene.add(mesh11);
    mesh11.rotation.set(1.57,0,0);
    mesh11.position.set(0,5,-23.5);

    var nave3 = new THREE.Group();
    nave3.add(mesh1,mesh2,mesh3, mesh4,mesh5,mesh6,mesh7,mesh8,mesh9,mesh10,mesh11);
    nave3.position.set(x,y,z);
    return nave3;
}