import React, { Suspense } from 'react';
import { Canvas, useLoader } from '@react-three/fiber';
import { OBJLoader } from 'three/examples/jsm/loaders/OBJLoader.js';
import { Stage, OrbitControls } from '@react-three/drei';

function Model() {
    const obj = useLoader(OBJLoader, '/models/dumbbell.obj');
    return <primitive object={obj} scale={0.5} />;
}

export const DumbbellModel: React.FC = () => {
    return (
        <div className="w-full h-full min-h-[4000px]">
            <Canvas shadows dpr={[1, 2]} camera={{ fov: 70 }}>
                <Suspense fallback={null}>
                    <Stage environment="city" intensity={0.35}>
                        <Model />
                    </Stage>
                </Suspense>
                <OrbitControls autoRotate autoRotateSpeed={0.5} enableZoom={false} />
            </Canvas>
        </div>
    );
};
