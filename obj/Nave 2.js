import * as THREE from '../js/three.module.js';
export default function Obj12({ x, y, z }) {
    //cuerpo de nave

    var g1 = new THREE.CylinderGeometry(3,3,20,100);
    var m1 = new THREE.MeshLambertMaterial ({
        color: 0x508499, side: THREE.DoubleSide
    });
    var mesh1 = new THREE.Mesh(g1,m1);
    //scene.add(mesh1);
    mesh1.rotation.set(-1.57,0,0);
    mesh1.position.set(0,5,0);

    var g2 = new THREE.CylinderGeometry(4,1,15,100);
    var m2 = new THREE.MeshLambertMaterial ({
        color: 0x508499, side: THREE.DoubleSide
    });
    var mesh2 = new THREE.Mesh(g2,m2);
    //scene.add(mesh2);
    mesh2.rotation.set(-1.57,0,0.196);
    mesh2.position.set(-4,5,0);

    var g4 = new THREE.CylinderGeometry(4,1,5,100);
    var m4 = new THREE.MeshLambertMaterial ({
        color: 0x9527F5, side: THREE.DoubleSide
    });
    var mesh4 = new THREE.Mesh(g4,m4);
    //scene.add(mesh4);
    mesh4.rotation.set(1.57,0,-0.180);
    mesh4.position.set(-5.8,5,-9.5);

    var g3 = new THREE.CylinderGeometry(4,1,15,100);
    var m3 = new THREE.MeshLambertMaterial ({
        color: 0x508499, side: THREE.DoubleSide
    });
    var mesh3 = new THREE.Mesh(g3,m3);
    //scene.add(mesh3);
    mesh3.rotation.set(-1.57,0,-0.196);
    mesh3.position.set(4,5,0);

    var g5 = new THREE.CylinderGeometry(4,1,5,100);
    var m5 = new THREE.MeshLambertMaterial ({
        color: 0x9527F5, side: THREE.DoubleSide
    });
    var mesh5 = new THREE.Mesh(g5,m5);
    //scene.add(mesh5);
    mesh5.rotation.set(1.57,0,0.180);
    mesh5.position.set(5.8,5,-9.5);

    var g6 = new THREE.CylinderGeometry(3,0.5,5,100);
    var m6 = new THREE.MeshLambertMaterial ({
        color: 0xF79F02, side: THREE.DoubleSide
    });
    var mesh6 = new THREE.Mesh(g6,m6);
    //scene.add(mesh6);
    mesh6.rotation.set(-1.57,0,0);
    mesh6.position.set(0,5,12.5);

    var g7 = new THREE.CylinderGeometry(3,0.5,5,100);
    var m7 = new THREE.MeshLambertMaterial ({
        color: 0x7D5099, side: THREE.DoubleSide
    });
    var mesh7 = new THREE.Mesh(g7,m7);
    //scene.add(mesh7);
    mesh7.rotation.set(1.57,0,0);
    mesh7.position.set(0,5,-12.5);

    var g8 = new THREE.CylinderGeometry(3,0.5,5,100);
    var m8 = new THREE.MeshLambertMaterial ({
        color: 0x7D5099, side: THREE.DoubleSide
    });
    var mesh8 = new THREE.Mesh(g8,m8);
    //scene.add(mesh8);
    mesh8.rotation.set(-1.57,0,0);
    mesh8.position.set(0,5,-13.5);

    var g9 = new THREE.SphereGeometry(2,50,50);
    var m9 = new THREE.MeshLambertMaterial ({
        color: 0x02C6F7, side: THREE.DoubleSide
    });
    var mesh9 = new THREE.Mesh(g9,m9);
    //scene.add(mesh9);
    mesh9.rotation.set(-1.57,0,0);
    mesh9.position.set(0,7,6);

    var g10 = new THREE.CylinderGeometry(2,2,3,100);
    var m10 = new THREE.MeshLambertMaterial ({
        color: 0x7D5099, side: THREE.DoubleSide
    });
    var mesh10 = new THREE.Mesh(g10,m10);
    //scene.add(mesh10);
    mesh10.rotation.set(0,0,0);
    mesh10.position.set(0,7,-3.5);


    var nave2 = new THREE.Group();
    nave2.add(mesh1,mesh2,mesh3,mesh4,mesh5,mesh6,mesh7,mesh8,mesh9,mesh10);
    nave2.position.set(x,y,z);
    return nave2;

}